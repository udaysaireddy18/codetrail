'use strict'

// Builds a self-contained program from a player's solution plus a small driver.
// The driver reads {"tests":[{"args":[...]}]} as JSON on stdin, calls the
// player's function once per test, and prints one marker line followed by a
// JSON array of results. Anything the player prints themselves stays on stdout
// before the marker and is returned separately as their console output.

// The marker carries a per-run random nonce so a player's own prints cannot
// pose as driver output. (A hostile program could still dig the nonce out of
// its own source, which is why hosted instances should also keep some tests
// unpublished: see docs/problems.md.)
const RESULT_MARKER = '__CODEARENA_RESULTS__'
const markerFor = nonce => `${RESULT_MARKER}${nonce}__`

const LANGUAGES = {
  javascript: { label: 'JavaScript', judge0Id: 63 },
  python: { label: 'Python 3', judge0Id: 71 },
  typescript: { label: 'TypeScript', judge0Id: 74 },
  java: { label: 'Java', judge0Id: 62 },
}

function functionNameFor(problem, language) {
  const fn = problem.function
  return language === 'python' ? fn.pythonName : fn.name
}

function javascriptProgram(code, name, marker, typescript = false) {
  // tsc needs the Node globals declared; at runtime this is plain Node.
  const prelude = typescript ? 'declare var require: any; declare var process: any;\n' : ''
  return `${prelude}${code}

;(function __codearenaMain() {
  const __input = JSON.parse(require('fs').readFileSync(0, 'utf8'))
  const __fn = typeof ${name} === 'function' ? ${name} : null
  const __results = __input.tests.map(test => {
    if (!__fn) return { ok: false, error: 'Function ${name} is not defined' }
    try {
      const value = __fn.apply(null, JSON.parse(JSON.stringify(test.args)))
      return { ok: true, value: value === undefined ? null : value }
    } catch (error) {
      return { ok: false, error: String(error && error.message ? error.message : error) }
    }
  })
  process.stdout.write('\\n${marker}\\n' + JSON.stringify(__results) + '\\n')
})()
`
}

function pythonProgram(code, name, marker) {
  return `${code}

def __codearena_main():
    import json, sys, copy
    data = json.loads(sys.stdin.read())
    fn = globals().get(${JSON.stringify(name)})
    results = []
    for test in data["tests"]:
        if not callable(fn):
            results.append({"ok": False, "error": "Function ${name} is not defined"})
            continue
        try:
            value = fn(*copy.deepcopy(test["args"]))
            if isinstance(value, tuple):
                value = list(value)
            results.append({"ok": True, "value": value})
        except Exception as error:
            results.append({"ok": False, "error": str(error) or type(error).__name__})
    sys.stdout.write("\\n${marker}\\n" + json.dumps(results) + "\\n")

__codearena_main()
`
}

// Judge0 compiles Java as Main.java and runs `java Main`, so only one public
// class is allowed. Player code therefore lives in a package-private Solution
// class. Accept both a complete class and a bare method list, and drop a
// redundant `public` modifier if a player copied a standalone class.
function javaSolutionClass(code) {
  const imports = []
  const kept = []
  for (const line of String(code || '').trim().split(/\r?\n/)) {
    if (/^\s*package\s+[^;]+;\s*$/.test(line)) continue
    if (/^\s*import\s+(?:static\s+)?[^;]+;\s*$/.test(line)) {
      imports.push(line.trim())
      continue
    }
    kept.push(line)
  }
  let body = kept.join('\n').trim()
  if (/\bclass\s+Solution\b/.test(body)) {
    body = body.replace(/^(\s*)public\s+(?:(?:final|abstract)\s+)*class\s+Solution\b/m, '$1class Solution')
  } else {
    body = `class Solution {\n${body}\n}`
  }
  // The driver owns the Main class name.
  body = body.replace(/^(\s*)public\s+(?:(?:final|abstract)\s+)*class\s+Main\b/m, '$1class Main')
  return imports.length ? `${imports.join('\n')}\n${body}` : body
}

function javaProgram(code, name, marker) {
  return `${javaSolutionClass(code)}

${javaDriver(name, marker)}
`
}

// A small JSON reader/writer and reflection driver. Judge0's Java runtime has
// no JSON library on the classpath, so the driver stays dependency free. All
// driver types are fully qualified to avoid clashes with player class names.
function javaDriver(name, marker) {
  return String.raw`
class __CodeTrailJson {
  static final String NL = "\n";

  static Object parse(String text) {
    if (text == null) throw new IllegalArgumentException("Empty input");
    __CodeTrailJson.Parser parser = new __CodeTrailJson.Parser(text);
    Object value = parser.readValue();
    parser.skipSpace();
    if (!parser.atEnd()) throw parser.fail("Unexpected trailing text");
    return value;
  }

  static Object toPlain(Object value) {
    if (value == null || value instanceof String || value instanceof Boolean || value instanceof Number) return value;
    if (value.getClass().isArray()) {
      java.util.List<Object> out = new java.util.ArrayList<Object>();
      int length = java.lang.reflect.Array.getLength(value);
      for (int i = 0; i < length; i++) out.add(toPlain(java.lang.reflect.Array.get(value, i)));
      return out;
    }
    if (value instanceof java.util.Collection) {
      java.util.List<Object> out = new java.util.ArrayList<Object>();
      for (Object item : (java.util.Collection<?>) value) out.add(toPlain(item));
      return out;
    }
    if (value instanceof java.util.Map) {
      java.util.Map<String, Object> out = new java.util.LinkedHashMap<String, Object>();
      for (java.util.Map.Entry<?, ?> entry : ((java.util.Map<?, ?>) value).entrySet()) {
        out.put(String.valueOf(entry.getKey()), toPlain(entry.getValue()));
      }
      return out;
    }
    return String.valueOf(value);
  }

  static Object coerce(Object value, Class<?> type) {
    if (value == null) {
      if (type == int.class || type == long.class || type == short.class || type == byte.class) return 0;
      if (type == double.class || type == float.class) return 0.0;
      if (type == boolean.class) return false;
      if (type == char.class) return '\0';
      return null;
    }
    if (type == Object.class || type == Number.class || type == java.io.Serializable.class) return toPlain(value);
    if (type == String.class || type == Character.class || type == char.class) {
      // A JSON string is already the Java string. Only serialize other shapes.
      String text = value instanceof String ? (String) value : stringify(value);
      return type == char.class ? text.charAt(0) : (type == Character.class ? text.charAt(0) : text);
    }
    if (type == Boolean.class || type == boolean.class) {
      if (value instanceof Boolean) return value;
      if (value instanceof String) return Boolean.valueOf((String) value);
      if (value instanceof Number) return ((Number) value).doubleValue() != 0.0;
      throw new IllegalArgumentException("Expected a boolean");
    }
    if (type == Integer.class || type == int.class || type == Long.class || type == long.class ||
        type == Short.class || type == short.class || type == Byte.class || type == byte.class) {
      long number = asLong(value);
      if (type == Byte.class || type == byte.class) return (byte) number;
      if (type == Short.class || type == short.class) return (short) number;
      if (type == Integer.class || type == int.class) return (int) number;
      return number;
    }
    if (type == Double.class || type == double.class || type == Float.class || type == float.class) {
      double number = asDouble(value);
      return type == Float.class || type == float.class ? (float) number : number;
    }
    if (type.isArray()) {
      if (!(value instanceof java.util.List)) throw new IllegalArgumentException("Expected a JSON array");
      java.util.List<?> list = (java.util.List<?>) value;
      Class<?> component = type.getComponentType();
      Object array = java.lang.reflect.Array.newInstance(component, list.size());
      for (int i = 0; i < list.size(); i++) {
        java.lang.reflect.Array.set(array, i, coerce(list.get(i), component));
      }
      return array;
    }
    if (java.util.Collection.class.isAssignableFrom(type)) {
      if (!(value instanceof java.util.List)) throw new IllegalArgumentException("Expected a JSON array");
      java.util.List<Object> out = new java.util.ArrayList<Object>();
      for (Object item : (java.util.List<?>) value) out.add(toPlain(item));
      return out;
    }
    if (type == java.util.Map.class && value instanceof java.util.Map) return value;
    if (type.isAssignableFrom(value.getClass())) return value;
    return toPlain(value);
  }

  static long asLong(Object value) {
    if (value instanceof Number) return ((Number) value).longValue();
    if (value instanceof Boolean) return ((Boolean) value) ? 1 : 0;
    if (value instanceof String) return Long.parseLong(((String) value).trim());
    throw new IllegalArgumentException("Expected a number");
  }

  static double asDouble(Object value) {
    if (value instanceof Number) return ((Number) value).doubleValue();
    if (value instanceof String) return Double.parseDouble(((String) value).trim());
    throw new IllegalArgumentException("Expected a number");
  }

  static String stringify(Object value) {
    StringBuilder out = new StringBuilder();
    write(out, toPlain(value));
    return out.toString();
  }

  static void write(StringBuilder out, Object value) {
    if (value == null) { out.append("null"); return; }
    if (value instanceof String) { quote(out, (String) value); return; }
    if (value instanceof Boolean) { out.append(((Boolean) value) ? "true" : "false"); return; }
    if (value instanceof Number) {
      double number = ((Number) value).doubleValue();
      if (Double.isNaN(number) || Double.isInfinite(number)) out.append("null");
      else out.append(value.toString());
      return;
    }
    if (value instanceof java.util.Map) {
      out.append('{');
      boolean first = true;
      for (java.util.Map.Entry<?, ?> entry : ((java.util.Map<?, ?>) value).entrySet()) {
        if (!first) out.append(',');
        first = false;
        quote(out, String.valueOf(entry.getKey()));
        out.append(':');
        write(out, entry.getValue());
      }
      out.append('}');
      return;
    }
    if (value instanceof java.util.List) {
      out.append('[');
      boolean first = true;
      for (Object item : (java.util.List<?>) value) {
        if (!first) out.append(',');
        first = false;
        write(out, item);
      }
      out.append(']');
      return;
    }
    quote(out, String.valueOf(value));
  }

  static void quote(StringBuilder out, String text) {
    out.append('"');
    for (int i = 0; i < text.length(); i++) {
      char c = text.charAt(i);
      if (c == '"') { out.append("\\\""); continue; }
      if (c == '\\') { out.append("\\\\"); continue; }
      if (c == '\n') { out.append("\\n"); continue; }
      if (c == '\r') { out.append("\\r"); continue; }
      if (c == '\t') { out.append("\\t"); continue; }
      if (c == '\b') { out.append("\\b"); continue; }
      if (c == '\f') { out.append("\\f"); continue; }
      if (c < 0x20) {
        String hex = Integer.toHexString(c);
        out.append("\\u0000", 0, 6 - hex.length()).append(hex);
      } else {
        out.append(c);
      }
    }
    out.append('"');
  }

  static String readAll(java.io.InputStream stream) throws Exception {
    java.io.ByteArrayOutputStream buffer = new java.io.ByteArrayOutputStream();
    byte[] chunk = new byte[8192];
    int count;
    while ((count = stream.read(chunk)) != -1) buffer.write(chunk, 0, count);
    return buffer.toString("UTF-8");
  }

  static class Parser {
    private final String text;
    private int pos;

    Parser(String text) { this.text = text; }

    boolean atEnd() { return pos >= text.length(); }

    void skipSpace() {
      while (!atEnd() && Character.isWhitespace(text.charAt(pos))) pos++;
    }

    char peek() { return atEnd() ? '\0' : text.charAt(pos); }

    IllegalArgumentException fail(String message) {
      return new IllegalArgumentException(message + " at position " + pos);
    }

    Object readValue() {
      skipSpace();
      if (atEnd()) throw fail("Expected a JSON value");
      char c = peek();
      if (c == '{') return readObject();
      if (c == '[') return readArray();
      if (c == '"') return readString();
      if (c == 't') { expect("true"); return Boolean.TRUE; }
      if (c == 'f') { expect("false"); return Boolean.FALSE; }
      if (c == 'n') { expect("null"); return null; }
      return readNumber();
    }

    void expect(String word) {
      if (!text.startsWith(word, pos)) throw fail("Invalid JSON");
      pos += word.length();
    }

    java.util.Map<String, Object> readObject() {
      pos++;
      java.util.Map<String, Object> map = new java.util.LinkedHashMap<String, Object>();
      skipSpace();
      if (peek() == '}') { pos++; return map; }
      while (true) {
        skipSpace();
        if (peek() != '"') throw fail("Expected a JSON key");
        String key = readString();
        skipSpace();
        if (peek() != ':') throw fail("Expected ':'");
        pos++;
        map.put(key, readValue());
        skipSpace();
        char c = peek();
        if (c == ',') { pos++; continue; }
        if (c == '}') { pos++; return map; }
        throw fail("Expected ',' or '}'");
      }
    }

    java.util.List<Object> readArray() {
      pos++;
      java.util.List<Object> list = new java.util.ArrayList<Object>();
      skipSpace();
      if (peek() == ']') { pos++; return list; }
      while (true) {
        list.add(readValue());
        skipSpace();
        char c = peek();
        if (c == ',') { pos++; continue; }
        if (c == ']') { pos++; return list; }
        throw fail("Expected ',' or ']'");
      }
    }

    String readString() {
      pos++;
      StringBuilder text = new StringBuilder();
      while (!atEnd()) {
        char c = nextChar();
        if (c == '"') return text.toString();
        if (c != '\\') { text.append(c); continue; }
        if (atEnd()) throw fail("Unterminated escape");
        char escape = nextChar();
        if (escape == 'u') {
          if (pos + 4 > this.text.length()) throw fail("Invalid unicode escape");
          int code = Integer.parseInt(this.text.substring(pos, pos + 4), 16);
          pos += 4;
          text.append((char) code);
          continue;
        }
        if (escape == '"' || escape == '\\' || escape == '/') text.append(escape);
        else if (escape == 'b') text.append('\b');
        else if (escape == 'f') text.append('\f');
        else if (escape == 'n') text.append('\n');
        else if (escape == 'r') text.append('\r');
        else if (escape == 't') text.append('\t');
        else throw fail("Invalid escape");
      }
      throw fail("Unterminated string");
    }

    char nextChar() { return text.charAt(pos++); }

    Object readNumber() {
      int start = pos;
      while (!atEnd() && "-+0123456789.eE".indexOf(peek()) >= 0) pos++;
      String token = text.substring(start, pos);
      if (token.isEmpty()) throw fail("Expected a number");
      try {
        if (token.indexOf('.') >= 0 || token.indexOf('e') >= 0 || token.indexOf('E') >= 0) return Double.valueOf(token);
        return Long.valueOf(token);
      } catch (NumberFormatException error) {
        throw fail("Invalid number");
      }
    }
  }
}

public class Main {
  public static void main(String[] args) throws Exception {
    String input = __CodeTrailJson.readAll(System.in);
    Object parsed = __CodeTrailJson.parse(input);
    java.util.Map<?, ?> root = (java.util.Map<?, ?>) parsed;
    java.util.List<?> tests = (java.util.List<?>) root.get("tests");
    java.util.List<Object> results = new java.util.ArrayList<Object>();
    Class<?> solution = null;
    try {
      solution = Class.forName("Solution");
    } catch (Throwable error) {
      // Reported per case below, so a missing class is not a runner failure.
    }

    for (Object entry : tests) {
      java.util.Map<?, ?> test = (java.util.Map<?, ?>) entry;
      java.util.List<?> arguments = (java.util.List<?>) test.get("args");
      java.util.Map<String, Object> result = new java.util.LinkedHashMap<String, Object>();
      try {
        java.lang.reflect.Method method = solution == null ? null : findMethod(solution, ${JSON.stringify(name)}, arguments.size());
        if (method == null) {
          result.put("ok", false);
          result.put("error", "Function ${name} is not defined");
        } else {
          Class<?>[] types = method.getParameterTypes();
          Object[] converted = new Object[types.length];
          for (int i = 0; i < types.length; i++) {
            converted[i] = __CodeTrailJson.coerce(arguments.get(i), types[i]);
          }
          method.setAccessible(true);
          Object target = null;
          if (!java.lang.reflect.Modifier.isStatic(method.getModifiers())) {
            java.lang.reflect.Constructor<?> constructor = solution.getDeclaredConstructor();
            constructor.setAccessible(true);
            target = constructor.newInstance();
          }
          Object value = method.invoke(target, converted);
          result.put("ok", true);
          result.put("value", __CodeTrailJson.toPlain(value));
        }
      } catch (Throwable error) {
        Throwable cause = error instanceof java.lang.reflect.InvocationTargetException && error.getCause() != null ? error.getCause() : error;
        String message = cause.getMessage();
        if (message == null || message.isEmpty()) message = cause.getClass().getSimpleName();
        result.put("ok", false);
        result.put("error", message);
      }
      results.add(result);
    }

    StringBuilder output = new StringBuilder();
    output.append(__CodeTrailJson.NL).append(${JSON.stringify(marker)}).append(__CodeTrailJson.NL);
    output.append(__CodeTrailJson.stringify(results)).append(__CodeTrailJson.NL);
    System.out.print(output.toString());
  }

  private static java.lang.reflect.Method findMethod(Class<?> type, String name, int arity) {
    java.lang.reflect.Method found = null;
    for (java.lang.reflect.Method method : type.getDeclaredMethods()) {
      if (!method.getName().equals(name) || method.getParameterCount() != arity) continue;
      if (found == null || java.lang.reflect.Modifier.isPublic(method.getModifiers())) found = method;
    }
    return found;
  }
}
`
}

function buildProgram({ language, code, problem, nonce }) {
  if (!/^[a-f0-9]{16,}$/.test(nonce || '')) throw new Error('A random hex nonce is required')
  if (!LANGUAGES[language]) throw new Error(`Unsupported language: ${language}`)
  const name = functionNameFor(problem, language)
  if (!/^[A-Za-z_][A-Za-z0-9_]*$/.test(name)) throw new Error(`Invalid function name: ${name}`)
  const marker = markerFor(nonce)
  if (language === 'python') return pythonProgram(code, name, marker)
  if (language === 'java') return javaProgram(code, name, marker)
  return javascriptProgram(code, name, marker, language === 'typescript')
}

function buildStdin(tests) {
  return JSON.stringify({ tests: tests.map(test => ({ args: test.args })) })
}

// Splits raw stdout into the player's own output and the driver's results.
function parseOutput(stdout, nonce) {
  // Windows runtimes emit CRLF; normalize before looking for the marker.
  const text = (stdout || '').replace(/\r\n/g, '\n')
  const marker = markerFor(nonce)
  const index = text.lastIndexOf(`\n${marker}\n`)
  if (index === -1) return { consoleOutput: text, results: null }
  const tail = text.slice(index + marker.length + 2).trim()
  try {
    return { consoleOutput: text.slice(0, index), results: JSON.parse(tail) }
  } catch {
    return { consoleOutput: text.slice(0, index), results: null }
  }
}

function starterCode(problem, language) {
  const fn = problem.function
  const params = fn.params.map(p => p.name)
  if (language === 'python') {
    const pyParams = params.map(toSnakeCase)
    return `def ${fn.pythonName}(${pyParams.join(', ')}):\n    # Your code here\n    pass\n`
  }
  if (language === 'java') {
    const typed = fn.params.map(p => `${javaType(p.type)} ${p.name}`)
    const returns = javaType(fn.returns)
    return `class Solution {\n  static ${returns} ${fn.name}(${typed.join(', ')}) {\n    // Your code here\n    ${javaReturn(returns)}\n  }\n}\n`
  }
  if (language === 'typescript') {
    const typed = fn.params.map(p => `${p.name}: ${tsType(p.type)}`)
    return `function ${fn.name}(${typed.join(', ')}): ${tsType(fn.returns)} {\n  // Your code here\n}\n`
  }
  return `function ${fn.name}(${params.join(', ')}) {\n  // Your code here\n}\n`
}

// Problem types use "integer"; TypeScript says number.
function tsType(type) {
  return String(type || 'any').replace(/integer|float/g, 'number')
}

// Maps problem types to Java signatures. Tuples become Object[] unless every
// element has the same type, in which case they become a normal array.
function javaType(type) {
  const raw = String(type || 'Object').trim()
  const suffix = (raw.match(/(\[\])+$/) || [''])[0]
  const base = raw.slice(0, raw.length - suffix.length).trim()
  return javaBaseType(base) + suffix
}

function javaBaseType(type) {
  if (type === 'integer') return 'int'
  if (type === 'float' || type === 'number') return 'double'
  if (type === 'boolean') return 'boolean'
  if (type === 'string') return 'String'
  if (type.startsWith('[') && type.endsWith(']')) {
    const parts = splitTopLevel(type.slice(1, -1)).map(javaType)
    return parts.every(part => part === parts[0]) ? `${parts[0]}[]` : 'Object[]'
  }
  return 'Object'
}

function splitTopLevel(text) {
  const parts = []
  let depth = 0
  let start = 0
  for (let i = 0; i < text.length; i++) {
    if (text[i] === '[') depth++
    if (text[i] === ']') depth--
    if (text[i] === ',' && depth === 0) {
      parts.push(text.slice(start, i).trim())
      start = i + 1
    }
  }
  parts.push(text.slice(start).trim())
  return parts
}

function javaReturn(type) {
  if (type.endsWith('[]')) return 'return null;'
  if (type === 'int') return 'return 0;'
  if (type === 'double') return 'return 0.0;'
  if (type === 'boolean') return 'return false;'
  if (type === 'String') return 'return "";'
  return 'return null;'
}

function toSnakeCase(name) {
  return name.replace(/([a-z0-9])([A-Z])/g, '$1_$2').toLowerCase()
}

module.exports = {
  LANGUAGES,
  RESULT_MARKER,
  buildProgram,
  buildStdin,
  parseOutput,
  starterCode,
  toSnakeCase,
  tsType,
  javaType,
  javaProgram,
}
