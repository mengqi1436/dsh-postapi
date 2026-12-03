window.__ModuleLoader__.load({
  id: 'dsh-postapi',
  factory(require) {
    var module = { exports: {} };
    var exports = module.exports;
var __create = Object.create;
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __getProtoOf = Object.getPrototypeOf;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
  // If the importer is in node compatibility mode or this is not an ESM
  // file that has been converted to a CommonJS file using a Babel-
  // compatible transform (i.e. "__esModule" has not been set), then set
  // "default" to the CommonJS "module.exports" for node compatibility.
  isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
  mod
));
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

// src/client/index.js
var index_exports = {};
__export(index_exports, {
  apply: () => apply,
  inject: () => inject
});
module.exports = __toCommonJS(index_exports);

// src/client/jsx-shim.js
var import_react = require("react");

// src/client/index.js
var import_react24 = require("react");

// src/client/shell/definition.js
var import_react2 = require("react");

// src/client/shell/locales.js
var POSTAPI_NS = "postapi";
var zh = {
  "type.label": "PostAPI",
  "guide.title": "\u6253\u5F00 PostAPI",
  "guide.description": "\u63A5\u53E3\u8BBE\u8BA1\u3001\u8C03\u8BD5\u3001Mock\u3001\u6D4B\u8BD5\u4E0E\u6587\u6863",
  "nav.overview": "\u603B\u89C8",
  "nav.doc": "\u6587\u6863",
  "nav.debug": "\u8C03\u8BD5",
  "nav.mock": "Mock",
  "nav.schema": "\u6570\u636E\u6A21\u578B",
  "nav.env": "\u73AF\u5883",
  "nav.history": "\u5386\u53F2",
  "nav.test": "\u6D4B\u8BD5",
  "nav.import": "\u5BFC\u5165\u5BFC\u51FA",
  "nav.flow": "\u6D41\u7A0B\u56FE",
  "nav.search": "\u641C\u7D22",
  "nav.settings": "\u8BBE\u7F6E",
  // —— 顶栏 ——
  "topbar.search": "\u5168\u5C40\u641C\u7D22",
  "topbar.searchPlaceholder": "\u641C\u7D22\u63A5\u53E3 / \u76EE\u5F55 / \u6A21\u578B",
  "topbar.newEndpoint": "\u65B0\u5EFA\u63A5\u53E3",
  "topbar.env": "\u73AF\u5883",
  "topbar.envDefault": "\u9ED8\u8BA4\u73AF\u5883",
  "topbar.theme": "\u4E3B\u9898",
  "topbar.themeDark": "\u6DF1\u8272",
  "topbar.themeLight": "\u6D45\u8272",
  "topbar.themeHint": "\u5207\u6362\u6D45\u8272 / \u6DF1\u8272\u76AE\u80A4",
  "topbar.settings": "\u8BBE\u7F6E",
  // —— 新建三级菜单 ——
  "topbar.new": "\u65B0\u5EFA",
  "menu.new.api": "\u63A5\u53E3",
  "menu.new.apiHttp": "HTTP \u63A5\u53E3",
  "menu.new.apiHttpBlank": "\u65B0\u5EFA\u7A7A\u767D\u63A5\u53E3",
  "menu.new.apiHttpCopy": "\u4ECE\u5DF2\u6709\u63A5\u53E3\u590D\u5236",
  "menu.new.apiWs": "WebSocket \u63A5\u53E3",
  "menu.new.apiWsBlank": "\u65B0\u5EFA WebSocket \u63A5\u53E3",
  "menu.new.apiWsCopy": "\u4ECE\u5DF2\u6709\u63A5\u53E3\u590D\u5236",
  "menu.new.apiRpc": "RPC \u63A5\u53E3",
  "menu.new.apiGrpc": "gRPC \u63A5\u53E3",
  "menu.new.apiGraphql": "GraphQL \u63A5\u53E3",
  "menu.new.folder": "\u76EE\u5F55",
  "menu.new.folderBlank": "\u65B0\u5EFA\u76EE\u5F55",
  "menu.new.folderSub": "\u65B0\u5EFA\u5B50\u76EE\u5F55",
  "menu.new.folderSubOne": "\u4E00\u7EA7\u5B50\u76EE\u5F55",
  "menu.new.folderSubTwo": "\u4E8C\u7EA7\u5B50\u76EE\u5F55",
  "menu.new.schema": "\u6570\u636E\u6A21\u578B",
  "menu.new.schemaJson": "\u65B0\u5EFA JSON \u6A21\u578B",
  "menu.new.schemaImport": "\u4ECE JSON \u5BFC\u5165",
  "menu.new.quick": "\u5FEB\u6377\u8BF7\u6C42",
  "menu.new.import": "\u5BFC\u5165",
  "menu.new.importDoc": "\u5BFC\u5165\u63A5\u53E3\u6587\u6863",
  "menu.new.importOpenapi": "OpenAPI / Swagger",
  "menu.new.importPostman": "Postman \u96C6\u5408",
  "menu.new.importApifox": "Apifox \u9879\u76EE JSON",
  "menu.new.importYapi": "YApi \u5BFC\u51FA JSON",
  "menu.new.importHar": "HAR \u6293\u5305",
  "menu.new.importCurl": "cURL \u547D\u4EE4",
  "menu.new.importData": "\u5BFC\u5165\u6570\u636E",
  "menu.new.importEnv": "\u73AF\u5883\u53D8\u91CF",
  "menu.new.importSchema": "\u6570\u636E\u6A21\u578B",
  "menu.new.test": "\u6D4B\u8BD5",
  "menu.new.testCase": "\u65B0\u5EFA\u6D4B\u8BD5\u7528\u4F8B",
  "menu.new.testScenario": "\u65B0\u5EFA\u6D4B\u8BD5\u573A\u666F",
  "menu.new.env": "\u73AF\u5883",
  "menu.new.flow": "\u6D41\u7A0B\u56FE",
  // —— 左树 / 右栏 ——
  "group.project": "\u9879\u76EE",
  "group.api": "\u63A5\u53E3",
  "group.data": "\u6570\u636E",
  "group.quality": "\u8D28\u91CF",
  "group.tools": "\u5DE5\u5177",
  "aside.nav": "\u5BFC\u822A",
  // —— 左面板头部 56px：搜索 + 新建 ——
  "sider.search": "\u641C\u7D22\u63A5\u53E3 / \u76EE\u5F55",
  "sider.new": "\u65B0\u5EFA",
  // —— 侧栏项目名行（254×40）——
  "sider.project": "\u9ED8\u8BA4\u9879\u76EE",
  "sider.branch": "main",
  "aside.about": "\u5F53\u524D\u9875\u9762",
  "aside.shortcuts": "\u5FEB\u6377\u5165\u53E3",
  "aside.noContext": "\u6682\u65E0\u4E0A\u4E0B\u6587\u4FE1\u606F",
  "aside.page.overview": "\u9879\u76EE\u603B\u89C8\uFF1A\u9879\u76EE\u5361\u7247\u3001\u6700\u8FD1\u63A5\u53E3\u4E0E\u5FEB\u6377\u5165\u53E3\u3002",
  "aside.page.doc": "\u63A5\u53E3\u6587\u6863\uFF1A\u76EE\u5F55\u6811\u3001\u53C2\u6570\u8868\u4E0E\u591A\u54CD\u5E94\u793A\u4F8B\u3002",
  "aside.page.debug": "\u8C03\u8BD5\uFF1A\u7F16\u8F91\u8BF7\u6C42\u5E76\u67E5\u770B\u54CD\u5E94\u4E0E\u8017\u65F6\u3002",
  "aside.page.mock": "Mock\uFF1A\u542F\u52A8\u672C\u5730 Mock \u670D\u52A1\u5E76\u7EF4\u62A4\u671F\u671B\u54CD\u5E94\u3002",
  "aside.page.schema": "\u6570\u636E\u6A21\u578B\uFF1AJSON Schema \u5B9A\u4E49\u4E0E\u793A\u4F8B\u751F\u6210\u3002",
  "aside.page.env": "\u73AF\u5883\uFF1A\u73AF\u5883\u53D8\u91CF\u3001\u5168\u5C40\u53D8\u91CF\u4E0E\u5BC6\u94A5\u3002",
  "aside.page.history": "\u5386\u53F2\uFF1A\u8C03\u8BD5\u8BF7\u6C42\u8BB0\u5F55\u4E0E\u56DE\u653E\u3002",
  "aside.page.test": "\u6D4B\u8BD5\uFF1A\u7528\u4F8B\u3001\u573A\u666F\u4E0E\u65AD\u8A00\u7ED3\u679C\u3002",
  "aside.page.import": "\u5BFC\u5165\u5BFC\u51FA\uFF1AOpenAPI / Postman / HAR / cURL\u3002",
  "aside.page.flow": "\u6D41\u7A0B\u56FE\uFF1A\u63A5\u53E3\u8C03\u7528\u987A\u5E8F\u4E0E\u65F6\u5E8F\u3002",
  "aside.page.search": "\u641C\u7D22\uFF1A\u6309\u5173\u952E\u5B57\u68C0\u7D22\u63A5\u53E3\u3001\u76EE\u5F55\u4E0E\u6A21\u578B\u3002",
  "aside.page.settings": "\u8BBE\u7F6E\uFF1A\u4E3B\u9898\u3001\u8BED\u8A00\u4E0E\u9879\u76EE\u53C2\u6570\u3002",
  "placeholder.title": "\u9875\u9762\u672A\u6CE8\u518C",
  "placeholder.body": "\u8BE5\u9875\u9762\u5C1A\u672A\u6CE8\u518C\uFF1A\u9875\u9762\u7531 src/client/pages/ \u81EA\u6CE8\u518C\uFF08window.__postapiPages.register\uFF09\u3002",
  "placeholder.hint": "\u9875\u9762\u6CE8\u518C\u540E\u6B64\u5904\u6E32\u67D3\u5BF9\u5E94\u5185\u5BB9\u3002",
  "api.missing": "postapi.storage / postapi.request \u6865\u5C1A\u672A\u8FDE\u901A\uFF0C\u5F53\u524D\u4E3A\u5185\u5B58\u6869\u3002"
};
var en = {
  "type.label": "PostAPI",
  "guide.title": "Open PostAPI",
  "guide.description": "API design, debug, mock, test and docs",
  "nav.overview": "Overview",
  "nav.doc": "Doc",
  "nav.debug": "Debug",
  "nav.mock": "Mock",
  "nav.schema": "Schemas",
  "nav.env": "Envs",
  "nav.history": "History",
  "nav.test": "Tests",
  "nav.import": "Import/Export",
  "nav.flow": "Flow",
  "nav.search": "Search",
  "nav.settings": "Settings",
  "topbar.search": "Global search",
  "topbar.searchPlaceholder": "Search endpoints / folders / schemas",
  "topbar.newEndpoint": "New endpoint",
  "topbar.env": "Environment",
  "topbar.envDefault": "Default env",
  "topbar.theme": "Theme",
  "topbar.themeDark": "Dark",
  "topbar.themeLight": "Light",
  "topbar.themeHint": "Toggle light / dark skin",
  "topbar.settings": "Settings",
  // —— New menu (three levels) ——
  "topbar.new": "New",
  "menu.new.api": "API",
  "menu.new.apiHttp": "HTTP API",
  "menu.new.apiHttpBlank": "Blank API",
  "menu.new.apiHttpCopy": "Copy from existing",
  "menu.new.apiWs": "WebSocket API",
  "menu.new.apiWsBlank": "New WebSocket API",
  "menu.new.apiWsCopy": "Copy from existing",
  "menu.new.apiRpc": "RPC API",
  "menu.new.apiGrpc": "gRPC API",
  "menu.new.apiGraphql": "GraphQL API",
  "menu.new.folder": "Folder",
  "menu.new.folderBlank": "New folder",
  "menu.new.folderSub": "New subfolder",
  "menu.new.folderSubOne": "First-level subfolder",
  "menu.new.folderSubTwo": "Second-level subfolder",
  "menu.new.schema": "Schema",
  "menu.new.schemaJson": "New JSON schema",
  "menu.new.schemaImport": "Import from JSON",
  "menu.new.quick": "Quick request",
  "menu.new.import": "Import",
  "menu.new.importDoc": "Import API document",
  "menu.new.importOpenapi": "OpenAPI / Swagger",
  "menu.new.importPostman": "Postman collection",
  "menu.new.importApifox": "Apifox project JSON",
  "menu.new.importYapi": "YApi export JSON",
  "menu.new.importHar": "HAR capture",
  "menu.new.importCurl": "cURL command",
  "menu.new.importData": "Import data",
  "menu.new.importEnv": "Environments",
  "menu.new.importSchema": "Schemas",
  "menu.new.test": "Test",
  "menu.new.testCase": "New test case",
  "menu.new.testScenario": "New scenario",
  "menu.new.env": "Environment",
  "menu.new.flow": "Flow diagram",
  "group.project": "Project",
  "group.api": "API",
  "group.data": "Data",
  "group.quality": "Quality",
  "group.tools": "Tools",
  "aside.nav": "Navigation",
  "sider.search": "Search endpoints / folders",
  "sider.new": "New",
  "sider.project": "Default project",
  "sider.branch": "main",
  "aside.about": "This page",
  "aside.shortcuts": "Shortcuts",
  "aside.noContext": "No context for this page",
  "aside.page.overview": "Project overview: cards, recent endpoints and shortcuts.",
  "aside.page.doc": "Endpoint doc: tree, parameter tables and response examples.",
  "aside.page.debug": "Debug: edit a request and inspect the response.",
  "aside.page.mock": "Mock: start the local mock server and maintain expectations.",
  "aside.page.schema": "Schemas: JSON Schema definitions and example generation.",
  "aside.page.env": "Environments: env vars, globals and secrets.",
  "aside.page.history": "History: debug request records and replay.",
  "aside.page.test": "Tests: cases, scenarios and assertion results.",
  "aside.page.import": "Import/Export: OpenAPI / Postman / HAR / cURL.",
  "aside.page.flow": "Flow: endpoint call order and timing.",
  "aside.page.search": "Search: keyword lookup across endpoints, folders and schemas.",
  "aside.page.settings": "Settings: theme, language and project options.",
  "placeholder.title": "Page not registered",
  "placeholder.body": "This page is not registered yet: pages self-register from src/client/pages/ (window.__postapiPages.register).",
  "placeholder.hint": "The page renders here once registered.",
  "api.missing": "postapi.storage / postapi.request bridge not reachable; using the in-memory stub."
};

// src/client/shell/definition.js
var POSTAPI_ID = "postapi";
var POSTAPI_KIND = "postapi";
function PostApiIcon(props) {
  const s = props && props.size || 16;
  return (0, import_react2.createElement)("svg", {
    viewBox: "0 0 64 64",
    width: s,
    height: s,
    "aria-hidden": true,
    style: { display: "block" }
  }, (0, import_react2.createElement)("path", { d: "M6 50 L54 26 L6 8 L6 24 L36 26 L6 28 Z", fill: "currentColor" }));
}
function postapiDefinition(t) {
  return {
    id: POSTAPI_ID,
    kind: POSTAPI_KIND,
    keepMounted: true,
    // 页类型（无 patterns），priority 不参与路由排序；显式写 'extension' 与 db-tool 一致。
    priority: "extension",
    title: () => t("type.label"),
    guide: [{
      // guide 条目 id 与类型 id 一致（db-tool 同款）：空态入口卡片按它打开本页签。
      id: POSTAPI_ID,
      order: 10,
      title: () => t("guide.title"),
      description: () => t("guide.description"),
      // icon 是 React 组件；缺它时官方 guide 只画立方体占位图。
      icon: PostApiIcon
    }]
  };
}

// src/client/shell/Body.js
var import_react3 = require("react");

// src/client/shell/registry.js
var pages = /* @__PURE__ */ new Map();
var pageRegistry = {
  register(name, component) {
    pages.set(name, component);
  },
  get(name) {
    return pages.get(name);
  },
  has(name) {
    return pages.has(name);
  },
  names() {
    return [...pages.keys()];
  }
};
function ensureGlobals() {
  if (typeof window === "undefined") return;
  window.__postapiPages = pageRegistry;
  const queued = window.__postapiQueue;
  if (Array.isArray(queued)) {
    for (const entry of queued.splice(0)) pageRegistry.register(entry[0], entry[1]);
  }
}
var BRIDGE_BASE = "/dsh-postapi/api";
async function bridgeCall(path, init) {
  const res = await fetch(BRIDGE_BASE + path, init);
  if (!res.ok) throw new Error("postapi bridge: HTTP " + res.status + " " + path);
  const payload = await res.json();
  if (!payload || payload.ok !== true) {
    const reason = payload && payload.error && payload.error.message ? payload.error.message : "\u54CD\u5E94\u7F3A\u5C11 ok:true";
    throw new Error("postapi bridge: " + reason + " (" + path + ")");
  }
  return payload.data;
}
function bridgePost(path, body) {
  return bridgeCall(path, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body ?? {})
  });
}
function bridgeGet(path, query) {
  const qs = new URLSearchParams();
  for (const [k, v] of Object.entries(query ?? {})) {
    if (v !== void 0 && v !== null && v !== "") qs.set(k, String(v));
  }
  const tail = qs.toString();
  return bridgeCall(path + (tail ? "?" + tail : ""));
}
function createBridgeStorage() {
  const post = (method, body) => bridgePost("/storage/" + method, body);
  return {
    // 既有 9 方法（签名保持不变）
    listProjects: () => bridgeCall("/storage/listProjects"),
    // 跨项目接口索引（@ 引用候选用，GET 形态同 listProjects）
    listEndpoints: () => bridgeCall("/storage/listEndpoints"),
    createProject: (name) => post("createProject", { name }),
    renameProject: (id, name) => post("renameProject", { id, name }),
    deleteProject: (id) => post("deleteProject", { id }),
    getProject: (id) => post("getProject", { id }),
    saveEndpoint: (projectId, endpoint) => post("saveEndpoint", { projectId, endpoint }),
    deleteEndpoint: (projectId, endpointId) => post("deleteEndpoint", { projectId, endpointId }),
    saveFolder: (projectId, folder) => post("saveFolder", { projectId, folder }),
    deleteFolder: (projectId, folderId) => post("deleteFolder", { projectId, folderId }),
    // 契约 §3 新增
    moveNode: (projectId, node) => post("moveNode", { projectId, ...node ?? {} }),
    importBundle: (projectId, bundle) => post("importBundle", { projectId, bundle }),
    saveSchema: (projectId, schema) => post("saveSchema", { projectId, schema }),
    deleteSchema: (projectId, schemaId) => post("deleteSchema", { projectId, schemaId }),
    saveEnvironment: (projectId, environment) => post("saveEnvironment", { projectId, environment }),
    deleteEnvironment: (projectId, envId) => post("deleteEnvironment", { projectId, envId }),
    saveGlobals: (projectId, globals) => post("saveGlobals", { projectId, globals }),
    saveProjectSettings: (projectId, settings) => post("saveProjectSettings", { projectId, settings }),
    saveFlow: (projectId, flow) => post("saveFlow", { projectId, flow }),
    saveResponse: (projectId, endpointId, response) => post("saveResponse", { projectId, endpointId, response }),
    deleteResponse: (projectId, endpointId, responseId) => post("deleteResponse", { projectId, endpointId, responseId }),
    getHistory: (projectId) => bridgeGet("/storage/getHistory", { projectId }),
    appendHistory: (projectId, entry) => post("appendHistory", { projectId, entry }),
    clearHistory: (projectId) => post("clearHistory", { projectId }),
    search: (projectId, keyword) => bridgeGet("/storage/search", { projectId, keyword })
  };
}
function createBridgeRequest() {
  return {
    send: (opts) => bridgePost("/request/send", opts ?? {}),
    preview: (opts) => bridgePost("/request/preview", opts ?? {})
  };
}
function createBridgeServices() {
  const post = bridgePost;
  return {
    script: { run: (code, options) => post("/script/run", { code, ...options ?? {} }) },
    mock: {
      start: (port) => post("/mock/start", { port }),
      stop: () => post("/mock/stop", {}),
      status: () => post("/mock/status", {})
    },
    schema: {
      example: (opts) => post("/schema/example", opts ?? {}),
      validate: (opts) => post("/schema/validate", opts ?? {})
    },
    import: {
      openapi: (json) => post("/import/openapi", { json }),
      postman: (json) => post("/import/postman", { json }),
      har: (json) => post("/import/har", { json }),
      curl: (text) => post("/import/curl", { text }),
      apifox: (json) => post("/import/apifox", { json }),
      yapi: (json) => post("/import/yapi", { json })
    },
    export: {
      openapi: (project) => post("/export/openapi", { project }),
      postman: (project) => post("/export/postman", { project }),
      har: (project) => post("/export/har", { project }),
      markdown: (project) => post("/export/markdown", { project })
    },
    codegen: { run: (opts) => post("/codegen/run", opts ?? {}) },
    test: {
      runCase: (projectId, caseId) => post("/test/runCase", { projectId, caseId }),
      runScenario: (projectId, scenarioId) => post("/test/runScenario", { projectId, scenarioId })
    },
    db: {
      test: (opts) => post("/db/test", opts ?? {}),
      query: (opts) => post("/db/query", opts ?? {}),
      close: (opts) => post("/db/close", opts ?? {})
    },
    ws: {
      open: (opts) => post("/ws/open", opts ?? {}),
      send: (opts) => post("/ws/send", opts ?? {}),
      messages: (opts) => post("/ws/messages", opts ?? {}),
      close: (opts) => post("/ws/close", opts ?? {})
    },
    // gRPC / Dubbo 调试（桥路由同名：POST /grpc/invoke、POST /dubbo/invoke）
    grpc: {
      invoke: (opts) => post("/grpc/invoke", opts ?? {})
    },
    dubbo: {
      invoke: (opts) => post("/dubbo/invoke", opts ?? {})
    }
  };
}
function nowIso() {
  return (/* @__PURE__ */ new Date()).toISOString();
}
function makeId(prefix) {
  return prefix + Date.now().toString(36) + Math.random().toString(36).slice(2, 4);
}
function emptyProject(id, name) {
  return {
    id,
    name,
    description: "",
    createdAt: nowIso(),
    updatedAt: nowIso(),
    schemaVersion: 2,
    folders: [],
    endpoints: [],
    schemas: [],
    environments: [],
    globals: { variables: [] },
    mocks: [],
    testCases: [],
    testScenarios: [],
    flow: { name: "", steps: [] },
    settings: { mockPort: 4010, proxyUrl: "", requestTimeoutMs: 3e4, historyLimit: 200 }
  };
}
function upsert(list, item, prefix) {
  const ts = nowIso();
  if (item && item.id) {
    const at = list.findIndex((x) => x.id === item.id);
    const merged = { ...at >= 0 ? list[at] : { createdAt: ts }, ...item, updatedAt: ts };
    if (at >= 0) list[at] = merged;
    else list.push(merged);
    return merged;
  }
  const created = { ...item, id: makeId(prefix), createdAt: ts, updatedAt: ts };
  list.push(created);
  return created;
}
function createStubStorage() {
  const projects = /* @__PURE__ */ new Map();
  const history = /* @__PURE__ */ new Map();
  const project = (id) => projects.get(id);
  const clone = (v) => v === void 0 ? void 0 : structuredClone(v);
  return {
    listProjects() {
      return [...projects.values()].map((p) => ({ id: p.id, name: p.name, updatedAt: p.updatedAt })).sort((a, b) => a.updatedAt < b.updatedAt ? 1 : -1);
    },
    // 桥降级兜底：无数据可索引，@ 引用候选为空（不抛错）
    listEndpoints() {
      return [];
    },
    createProject(name) {
      const created = emptyProject(makeId("proj_"), String(name ?? "\u65B0\u9879\u76EE"));
      projects.set(created.id, created);
      return clone(created);
    },
    renameProject(id, name) {
      const p = project(id);
      if (p) {
        p.name = String(name ?? p.name);
        p.updatedAt = nowIso();
      }
      return clone(p);
    },
    deleteProject(id) {
      projects.delete(id);
      history.delete(id);
    },
    getProject(id) {
      return clone(project(id));
    },
    saveEndpoint(projectId, endpoint) {
      const p = project(projectId);
      if (!p) return void 0;
      p.updatedAt = nowIso();
      return clone(upsert(p.endpoints, endpoint ?? {}, "ep_"));
    },
    deleteEndpoint(projectId, endpointId) {
      const p = project(projectId);
      if (!p) return void 0;
      p.endpoints = p.endpoints.filter((e) => e.id !== endpointId);
      p.updatedAt = nowIso();
      return { id: endpointId };
    },
    saveFolder(projectId, folder) {
      const p = project(projectId);
      if (!p) return void 0;
      p.updatedAt = nowIso();
      return clone(upsert(p.folders, folder ?? {}, "fld_"));
    },
    deleteFolder(projectId, folderId) {
      const p = project(projectId);
      if (!p) return void 0;
      p.folders = p.folders.filter((f) => f.id !== folderId);
      for (const e of p.endpoints) if (e.folderId === folderId) e.folderId = null;
      for (const f of p.folders) if (f.parentId === folderId) f.parentId = null;
      p.updatedAt = nowIso();
      return { id: folderId };
    },
    moveNode(projectId, node) {
      const p = project(projectId);
      if (!p) return void 0;
      const { kind, id, parentId = null, order } = node ?? {};
      const list = kind === "folder" ? p.folders : p.endpoints;
      const hit = list.find((x) => x.id === id);
      if (!hit) return void 0;
      if (kind === "folder") hit.parentId = parentId;
      else hit.folderId = parentId;
      if (order !== void 0) hit.order = order;
      p.updatedAt = nowIso();
      return clone(hit);
    },
    /** 桥不可达时的兜底：与 host importBundle 同形返回（计数 + 空映射），数据不落盘。 */
    importBundle(projectId, bundle) {
      const p = project(projectId);
      const b = bundle && typeof bundle === "object" ? bundle : {};
      const count = (v) => Array.isArray(v) ? v.length : 0;
      const result = { folders: count(b.folders), endpoints: count(b.endpoints), schemas: count(b.schemas), idMap: {} };
      if (p) p.updatedAt = nowIso();
      return result;
    },
    saveSchema(projectId, schema) {
      const p = project(projectId);
      if (!p) return void 0;
      p.updatedAt = nowIso();
      return clone(upsert(p.schemas, schema ?? {}, "sch_"));
    },
    deleteSchema(projectId, schemaId) {
      const p = project(projectId);
      if (!p) return void 0;
      p.schemas = p.schemas.filter((s) => s.id !== schemaId);
      p.updatedAt = nowIso();
      return { id: schemaId };
    },
    saveEnvironment(projectId, environment) {
      const p = project(projectId);
      if (!p) return void 0;
      p.updatedAt = nowIso();
      return clone(upsert(p.environments, environment ?? {}, "env_"));
    },
    deleteEnvironment(projectId, envId) {
      const p = project(projectId);
      if (!p) return void 0;
      p.environments = p.environments.filter((e) => e.id !== envId);
      p.updatedAt = nowIso();
      return { id: envId };
    },
    saveGlobals(projectId, globals) {
      const p = project(projectId);
      if (!p) return void 0;
      p.globals = { variables: [], ...globals ?? {} };
      p.updatedAt = nowIso();
      return clone(p.globals);
    },
    saveProjectSettings(projectId, settings) {
      const p = project(projectId);
      if (!p) return void 0;
      p.settings = { ...p.settings, ...settings ?? {} };
      p.updatedAt = nowIso();
      return clone(p.settings);
    },
    saveFlow(projectId, flow) {
      const p = project(projectId);
      if (!p) return void 0;
      p.flow = { name: "", steps: [], ...flow ?? {} };
      p.updatedAt = nowIso();
      return clone(p.flow);
    },
    saveResponse(projectId, endpointId, response) {
      const p = project(projectId);
      if (!p) return void 0;
      const ep = p.endpoints.find((e) => e.id === endpointId);
      if (!ep) return void 0;
      ep.responses = Array.isArray(ep.responses) ? ep.responses : [];
      p.updatedAt = nowIso();
      return clone(upsert(ep.responses, response ?? {}, "res_"));
    },
    deleteResponse(projectId, endpointId, responseId) {
      const p = project(projectId);
      if (!p) return void 0;
      const ep = p.endpoints.find((e) => e.id === endpointId);
      if (ep && Array.isArray(ep.responses)) ep.responses = ep.responses.filter((r) => r.id !== responseId);
      p.updatedAt = nowIso();
      return { id: responseId };
    },
    getHistory(projectId) {
      return { entries: clone(history.get(projectId) || []) };
    },
    appendHistory(projectId, entry) {
      const p = project(projectId);
      const limit = p && p.settings && p.settings.historyLimit || 200;
      const list = history.get(projectId) || [];
      const created = { id: makeId("his_"), at: nowIso(), ...entry ?? {} };
      list.unshift(created);
      history.set(projectId, list.slice(0, limit));
      return clone(created);
    },
    clearHistory(projectId) {
      const n = (history.get(projectId) || []).length;
      history.set(projectId, []);
      return { cleared: n };
    },
    search(projectId, keyword) {
      const p = project(projectId);
      const kw = String(keyword ?? "").toLowerCase();
      if (!p || kw === "") return { endpoints: [], schemas: [], folders: [] };
      const hit = (obj, fields) => fields.some((f) => String(obj[f] ?? "").toLowerCase().includes(kw));
      return {
        endpoints: clone(p.endpoints.filter((e) => hit(e, ["name", "url", "description"]))),
        schemas: clone(p.schemas.filter((s) => hit(s, ["name", "description"]))),
        folders: clone(p.folders.filter((f) => hit(f, ["name"])))
      };
    }
  };
}
function createStubRequest() {
  return async function send(opts = {}) {
    const { method = "GET", url = "", params, headers, body, auth, timeoutMs = 3e4 } = opts;
    const started = Date.now();
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), timeoutMs);
    try {
      const finalUrl = new URL(url, typeof location !== "undefined" ? location.href : "http://localhost/");
      for (const { key, value, enabled = true } of params ?? []) {
        if (enabled && key) finalUrl.searchParams.set(String(key), String(value ?? ""));
      }
      const h = new Headers();
      for (const { key, value, enabled = true } of headers ?? []) {
        if (enabled && key) h.set(String(key), String(value ?? ""));
      }
      let bodyText2;
      if (body && body.type !== "none" && method !== "GET" && method !== "HEAD") {
        if (body.type === "json") {
          bodyText2 = body.content ?? "";
          if (!h.has("Content-Type")) h.set("Content-Type", "application/json");
        } else if (body.type === "form") {
          bodyText2 = body.content ?? "";
          if (!h.has("Content-Type")) h.set("Content-Type", "application/x-www-form-urlencoded");
        } else {
          bodyText2 = body.content ?? "";
        }
      }
      if (auth?.type === "bearer" && auth.token) h.set("Authorization", "Bearer " + auth.token);
      if (auth?.type === "basic" && auth.username !== void 0) {
        h.set("Authorization", "Basic " + btoa(auth.username + ":" + (auth.password ?? "")));
      }
      const res = await fetch(finalUrl.toString(), { method, headers: h, body: bodyText2, signal: controller.signal });
      const text = await res.text();
      return {
        status: res.status,
        statusText: res.statusText,
        headers: Object.fromEntries(res.headers.entries()),
        body: text,
        bodySize: text.length,
        timeMs: Date.now() - started
      };
    } catch (error) {
      return {
        status: 0,
        statusText: "",
        headers: {},
        body: "",
        bodySize: 0,
        timeMs: Date.now() - started,
        error: { message: error instanceof Error ? error.message : String(error), aborted: controller.signal.aborted }
      };
    } finally {
      clearTimeout(timer);
    }
  };
}
function createStubServices() {
  return {
    script: {
      run: async () => ({ ok: false, error: "\u811A\u672C\u6C99\u7BB1\u4E0D\u53EF\u7528\uFF08\u6865\u964D\u7EA7\uFF1A\u9700 host \u4FA7 vm \u6C99\u7BB1\uFF09", logs: [], variables: {}, tests: [], exports: {} })
    },
    mock: {
      start: async () => ({ running: false, port: 0, error: "Mock \u670D\u52A1\u4E0D\u53EF\u7528\uFF08\u6865\u964D\u7EA7\uFF09" }),
      stop: async () => ({ running: false, port: 0 }),
      status: async () => ({ running: false, port: 0 })
    },
    schema: {
      example: async () => ({ example: {} }),
      validate: async () => ({ ok: true, message: "\u964D\u7EA7\uFF1A\u6865\u4E0D\u53EF\u8FBE\uFF0C\u672A\u6267\u884C\u670D\u52A1\u7AEF\u6821\u9A8C" })
    },
    import: {
      openapi: async () => ({ folders: [], endpoints: [], schemas: [] }),
      postman: async () => ({ folders: [], endpoints: [], schemas: [] }),
      har: async () => ({ folders: [], endpoints: [], schemas: [] }),
      curl: async () => ({ folders: [], endpoints: [], schemas: [], endpoint: null }),
      apifox: async () => ({ folders: [], endpoints: [], schemas: [] }),
      yapi: async () => ({ folders: [], endpoints: [], schemas: [] })
    },
    export: {
      openapi: async () => "",
      postman: async () => "",
      har: async () => "",
      markdown: async () => ""
    },
    codegen: { run: async () => "" },
    test: {
      runCase: async (projectId, caseId) => ({ caseId, passed: false, results: [], durationMs: 0, error: "\u6D4B\u8BD5\u8FD0\u884C\u5668\u4E0D\u53EF\u7528\uFF08\u6865\u964D\u7EA7\uFF09" }),
      runScenario: async (projectId, scenarioId) => ({ scenarioId, passed: false, steps: [], durationMs: 0, error: "\u6D4B\u8BD5\u8FD0\u884C\u5668\u4E0D\u53EF\u7528\uFF08\u6865\u964D\u7EA7\uFF09" })
    },
    db: {
      test: async () => ({ ok: false, error: { code: "UNAVAILABLE", message: "\u6570\u636E\u5E93\u64CD\u4F5C\u4E0D\u53EF\u7528\uFF08\u6865\u964D\u7EA7\uFF09" } }),
      query: async () => ({ ok: false, error: { code: "UNAVAILABLE", message: "\u6570\u636E\u5E93\u64CD\u4F5C\u4E0D\u53EF\u7528\uFF08\u6865\u964D\u7EA7\uFF09" } }),
      close: async () => ({ ok: false, error: { code: "UNAVAILABLE", message: "\u6570\u636E\u5E93\u64CD\u4F5C\u4E0D\u53EF\u7528\uFF08\u6865\u964D\u7EA7\uFF09" } })
    },
    ws: {
      open: async () => ({ id: "", url: "", status: "unavailable", messages: [], error: { kind: "unavailable", message: "WebSocket \u8C03\u8BD5\u4E0D\u53EF\u7528\uFF08\u6865\u964D\u7EA7\uFF09" } }),
      send: async () => ({ ok: false, error: { kind: "unavailable", message: "WebSocket \u8C03\u8BD5\u4E0D\u53EF\u7528\uFF08\u6865\u964D\u7EA7\uFF09" } }),
      messages: async () => ({ ok: false, lastIndex: 0, messages: [], error: { kind: "unavailable", message: "WebSocket \u8C03\u8BD5\u4E0D\u53EF\u7528\uFF08\u6865\u964D\u7EA7\uFF09" } }),
      close: async () => ({ ok: false, error: { kind: "unavailable", message: "WebSocket \u8C03\u8BD5\u4E0D\u53EF\u7528\uFF08\u6865\u964D\u7EA7\uFF09" } })
    },
    grpc: {
      invoke: async () => ({ ok: false, error: { code: "UNAVAILABLE", message: "gRPC \u8C03\u8BD5\u4E0D\u53EF\u7528\uFF08\u6865\u964D\u7EA7\uFF09" } })
    },
    dubbo: {
      invoke: async () => ({ ok: false, error: { code: "UNAVAILABLE", message: "Dubbo \u8C03\u8BD5\u4E0D\u53EF\u7528\uFF08\u6865\u964D\u7EA7\uFF09" } })
    }
  };
}
var STORAGE_METHODS = [
  "listProjects",
  "listEndpoints",
  "createProject",
  "renameProject",
  "deleteProject",
  "getProject",
  "saveEndpoint",
  "deleteEndpoint",
  "saveFolder",
  "deleteFolder",
  "moveNode",
  "importBundle",
  "saveSchema",
  "deleteSchema",
  "saveEnvironment",
  "deleteEnvironment",
  "saveGlobals",
  "saveProjectSettings",
  "saveFlow",
  "saveResponse",
  "deleteResponse",
  "getHistory",
  "appendHistory",
  "clearHistory",
  "search"
];
var REQUEST_METHODS = ["send", "preview"];
var SERVICE_METHODS = {
  script: ["run"],
  mock: ["start", "stop", "status"],
  schema: ["example", "validate"],
  import: ["openapi", "postman", "har", "curl", "apifox", "yapi"],
  export: ["openapi", "postman", "har", "markdown"],
  codegen: ["run"],
  test: ["runCase", "runScenario"],
  db: ["test", "query", "close"],
  ws: ["open", "send", "messages", "close"],
  grpc: ["invoke"],
  dubbo: ["invoke"]
};
function installApi() {
  if (typeof window === "undefined") return void 0;
  let warned = false;
  const warnOnce = () => {
    if (warned) return;
    warned = true;
    try {
      console.warn("[dsh-postapi] " + BRIDGE_BASE + " \u6865\u4E0D\u53EF\u8FBE\uFF0C\u672C\u6B21\u8D77\u964D\u7EA7\u5185\u5B58\u6869\uFF08\u6570\u636E\u4E0D\u843D\u76D8\uFF09");
    } catch {
    }
  };
  const wrap = (bridgeFn, stubFn) => (...args) => Promise.resolve().then(() => bridgeFn(...args)).catch(() => {
    warnOnce();
    return stubFn(...args);
  });
  const bridgeStorage = createBridgeStorage();
  const stubStorage = createStubStorage();
  const storage = {};
  for (const method of STORAGE_METHODS) storage[method] = wrap(bridgeStorage[method], stubStorage[method]);
  const bridgeRequest = createBridgeRequest();
  const stubSend = createStubRequest();
  const requestStub = {
    send: stubSend,
    preview: async (opts = {}) => ({ url: { resolved: String(opts.url ?? ""), missing: [] }, params: opts.params ?? [], headers: opts.headers ?? [], body: opts.body ?? null })
  };
  const request = {};
  for (const method of REQUEST_METHODS) request[method] = wrap(bridgeRequest[method], requestStub[method]);
  const bridgeServices = createBridgeServices();
  const stubServices = createStubServices();
  const api = { storage, request };
  for (const [ns, methods] of Object.entries(SERVICE_METHODS)) {
    api[ns] = {};
    for (const method of methods) api[ns][method] = wrap(bridgeServices[ns][method], stubServices[ns][method]);
  }
  Promise.resolve().then(async () => {
    const payload = await bridgeGet("/health").catch(() => null);
    const root = payload && typeof payload.storeRoot === "string" ? payload.storeRoot : "";
    if (root.trim()) api.storeRoot = root;
  }).catch(() => {
  });
  window.__postapiApi = api;
  return api;
}

// src/client/shell/menu.js
var NEW_MENU = [
  {
    id: "api",
    labelKey: "menu.new.api",
    children: [
      {
        id: "api-http",
        labelKey: "menu.new.apiHttp",
        children: [
          { id: "api-http-blank", labelKey: "menu.new.apiHttpBlank", action: { kind: "route", hash: "#/doc", query: "new=1" } },
          { id: "api-http-copy", labelKey: "menu.new.apiHttpCopy", action: { kind: "route", hash: "#/doc", query: "copy=1" } }
        ]
      },
      {
        id: "api-ws",
        labelKey: "menu.new.apiWs",
        children: [
          { id: "api-ws-blank", labelKey: "menu.new.apiWsBlank", action: { kind: "route", hash: "#/doc", query: "protocol=websocket" } },
          { id: "api-ws-copy", labelKey: "menu.new.apiWsCopy", action: { kind: "route", hash: "#/doc", query: "protocol=websocket&copy=1" } }
        ]
      },
      {
        id: "api-rpc",
        labelKey: "menu.new.apiRpc",
        children: [
          { id: "api-rpc-grpc", labelKey: "menu.new.apiGrpc", action: { kind: "route", hash: "#/doc", query: "protocol=grpc" } },
          { id: "api-rpc-graphql", labelKey: "menu.new.apiGraphql", action: { kind: "route", hash: "#/doc", query: "protocol=graphql" } }
        ]
      }
    ]
  },
  {
    id: "folder",
    labelKey: "menu.new.folder",
    children: [
      { id: "folder-blank", labelKey: "menu.new.folderBlank", action: { kind: "route", hash: "#/doc", query: "newFolder=1" } },
      {
        id: "folder-sub",
        labelKey: "menu.new.folderSub",
        children: [
          { id: "folder-sub-one", labelKey: "menu.new.folderSubOne", action: { kind: "route", hash: "#/doc", query: "newFolder=1&depth=2" } },
          { id: "folder-sub-two", labelKey: "menu.new.folderSubTwo", action: { kind: "route", hash: "#/doc", query: "newFolder=1&depth=3" } }
        ]
      }
    ]
  },
  {
    id: "schema",
    labelKey: "menu.new.schema",
    children: [
      { id: "schema-json", labelKey: "menu.new.schemaJson", action: { kind: "route", hash: "#/schema", query: "new=1" } },
      { id: "schema-import", labelKey: "menu.new.schemaImport", action: { kind: "route", hash: "#/schema", query: "import=1" } }
    ]
  },
  {
    id: "quick",
    labelKey: "menu.new.quick",
    action: { kind: "route", hash: "#/debug", query: "quick=1" }
  },
  {
    id: "import",
    labelKey: "menu.new.import",
    children: [
      {
        id: "import-doc",
        labelKey: "menu.new.importDoc",
        children: [
          { id: "import-openapi", labelKey: "menu.new.importOpenapi", action: { kind: "route", hash: "#/import", query: "kind=openapi" } },
          { id: "import-postman", labelKey: "menu.new.importPostman", action: { kind: "route", hash: "#/import", query: "kind=postman" } },
          { id: "import-apifox", labelKey: "menu.new.importApifox", action: { kind: "route", hash: "#/import", query: "kind=apifox" } },
          { id: "import-yapi", labelKey: "menu.new.importYapi", action: { kind: "route", hash: "#/import", query: "kind=yapi" } },
          { id: "import-har", labelKey: "menu.new.importHar", action: { kind: "route", hash: "#/import", query: "kind=har" } },
          { id: "import-curl", labelKey: "menu.new.importCurl", action: { kind: "route", hash: "#/import", query: "kind=curl" } }
        ]
      },
      {
        id: "import-data",
        labelKey: "menu.new.importData",
        children: [
          { id: "import-env", labelKey: "menu.new.importEnv", action: { kind: "route", hash: "#/import", query: "kind=env" } },
          { id: "import-schema", labelKey: "menu.new.importSchema", action: { kind: "route", hash: "#/import", query: "kind=schema" } }
        ]
      }
    ]
  },
  { id: "sep-1", separator: true },
  {
    id: "test",
    labelKey: "menu.new.test",
    children: [
      { id: "test-case", labelKey: "menu.new.testCase", action: { kind: "route", hash: "#/test", query: "new=case" } },
      { id: "test-scenario", labelKey: "menu.new.testScenario", action: { kind: "route", hash: "#/test", query: "new=scenario" } }
    ]
  },
  {
    id: "env",
    labelKey: "menu.new.env",
    action: { kind: "route", hash: "#/env", query: "new=1" }
  },
  {
    id: "flow",
    labelKey: "menu.new.flow",
    action: { kind: "route", hash: "#/flow", query: "new=1" }
  }
];
function actionHash(action) {
  if (!action || action.kind !== "route") return "";
  const q = action.query ? (action.hash.indexOf("?") >= 0 ? "&" : "?") + action.query : "";
  return action.hash + q;
}

// src/client/shell/Body.js
var THEME_KEY = "postapi.settings.theme";
var ENV_KEY = "postapi.settings.env";
var ROUTES = [
  { name: "overview", hash: "#/overview", labelKey: "nav.overview", icon: "grid" },
  { name: "doc", hash: "#/doc", labelKey: "nav.doc", icon: "book" },
  { name: "debug", hash: "#/debug", labelKey: "nav.debug", icon: "send" },
  { name: "mock", hash: "#/mock", labelKey: "nav.mock", icon: "cube" },
  { name: "schema", hash: "#/schema", labelKey: "nav.schema", icon: "db" },
  { name: "env", hash: "#/env", labelKey: "nav.env", icon: "sliders" },
  { name: "history", hash: "#/history", labelKey: "nav.history", icon: "clock" },
  { name: "test", hash: "#/test", labelKey: "nav.test", icon: "check" },
  { name: "import", hash: "#/import", labelKey: "nav.import", icon: "swap" },
  { name: "flow", hash: "#/flow", labelKey: "nav.flow", icon: "flow" },
  { name: "search", hash: "#/search", labelKey: "nav.search", icon: "search" },
  { name: "settings", hash: "#/settings", labelKey: "nav.settings", icon: "gear" }
];
var PARAM_ROUTES = ["doc", "schema", "debug"];
var NAV_GROUPS = [
  { id: "project", labelKey: "group.project", icon: "grid", routes: ["overview"] },
  { id: "api", labelKey: "group.api", icon: "layers", routes: ["doc", "debug", "mock"] },
  { id: "data", labelKey: "group.data", icon: "db", routes: ["schema", "env"] },
  { id: "quality", labelKey: "group.quality", icon: "check", routes: ["test", "history", "flow"] },
  { id: "tools", labelKey: "group.tools", icon: "sliders", routes: ["import", "search", "settings"] }
];
var ICON_PATHS = {
  grid: ["M4 4h6v6H4z", "M14 4h6v6h-6z", "M4 14h6v6H4z", "M14 14h6v6h-6z"],
  layers: ["M4 7h16", "M4 12h16", "M4 17h10"],
  db: ["M5 6c0-1.1 3.1-2 7-2s7 .9 7 2-3.1 2-7 2-7-.9-7-2z", "M5 6v12c0 1.1 3.1 2 7 2s7-.9 7-2V6", "M5 12c0 1.1 3.1 2 7 2s7-.9 7-2"],
  check: ["M4 12l5 5L20 6"],
  sliders: ["M4 7h10", "M18 7h2", "M4 17h4", "M12 17h8", "M14 4v6", "M8 14v6"],
  sun: ["M12 4v2", "M12 18v2", "M4 12h2", "M18 12h2", "M6.3 6.3l1.4 1.4", "M16.3 16.3l1.4 1.4", "M6.3 17.7l1.4-1.4", "M16.3 7.7l1.4-1.4"],
  moon: ["M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5z"],
  gear: ["M12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6z", "M19 12a7 7 0 0 0-.1-1l2-1.5-2-3.4-2.3 1a7 7 0 0 0-1.7-1L14.5 3h-4l-.4 2.6a7 7 0 0 0-1.7 1l-2.3-1-2 3.4 2 1.5a7 7 0 0 0 0 2l-2 1.5 2 3.4 2.3-1a7 7 0 0 0 1.7 1l.4 2.6h4l.4-2.6a7 7 0 0 0 1.7-1l2.3 1 2-3.4-2-1.5c.1-.3.1-.7.1-1z"],
  help: ["M12 18h.01", "M9.1 9a3 3 0 1 1 4.2 2.7c-.8.5-1.3 1.1-1.3 2.3", "M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18z"],
  plus: ["M12 5v14", "M5 12h14"],
  close: ["M6 6l12 12", "M18 6L6 18"],
  book: ["M4 5.5A2.5 2.5 0 0 1 6.5 3H20v18H6.5A2.5 2.5 0 0 1 4 18.5z", "M8 3v18"],
  send: ["M21 3L10 14", "M21 3l-7 18-4-7-7-4z"],
  cube: ["M12 3l8 4.5v9L12 21l-8-4.5v-9z", "M12 12l8-4.5", "M12 12v9", "M12 12L4 7.5"],
  clock: ["M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18z", "M12 7v5l3 2"],
  swap: ["M4 8h13l-3-3", "M20 16H7l3 3"],
  flow: ["M5 6h5", "M14 6h5", "M7.5 6v12", "M16.5 6v12", "M5 18h5", "M14 18h5"],
  search: ["M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14z", "M20 20l-4.2-4.2"]
};
function Icon({ name, size = 20 }) {
  const paths = ICON_PATHS[name] || ICON_PATHS.grid;
  return (0, import_react3.createElement)("svg", {
    viewBox: "0 0 24 24",
    width: size,
    height: size,
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.6,
    strokeLinecap: "round",
    strokeLinejoin: "round",
    "aria-hidden": true,
    style: { display: "block" }
  }, paths.map((d, i) => (0, import_react3.createElement)("path", { key: i, d })));
}
function MenuTree({ items, openPath, onOpen, onPick, depth = 1, pos }) {
  const openId = openPath.length >= depth ? openPath[depth - 1] : null;
  const openNode = openId ? items.find((n) => n && n.id === openId) : null;
  const style = pos ? { top: pos.top + "px", left: pos.left + "px" } : void 0;
  const itemRef = (0, import_react3.useRef)(null);
  const childPos = (0, import_react3.useMemo)(() => {
    const el = itemRef.current;
    if (!el || typeof el.getBoundingClientRect !== "function") return void 0;
    const r = el.getBoundingClientRect();
    const w = 200;
    const gap = 4;
    const left = r.left - w - gap >= gap ? r.left - w - gap : r.right + gap;
    const maxTop = (typeof window !== "undefined" ? window.innerHeight : 800) - 12 * 32 - 16;
    const top = Math.max(8, Math.min(r.top - 4, maxTop));
    return { top, left };
  }, [openId]);
  return /* @__PURE__ */ (0, import_react3.createElement)("div", { className: "pp-menu", role: "menu", "data-depth": depth, style }, items.map((node) => {
    if (!node || node.separator) return /* @__PURE__ */ (0, import_react3.createElement)("div", { key: node && node.id ? node.id : "sep", className: "pp-menu-sep", role: "separator" });
    const hasKids = Array.isArray(node.children) && node.children.length > 0;
    const isOpen = Boolean(openNode) && openNode.id === node.id;
    if (hasKids) {
      return /* @__PURE__ */ (0, import_react3.createElement)("div", { key: node.id, className: "pp-menu-anchor", "data-index": items.indexOf(node) }, /* @__PURE__ */ (0, import_react3.createElement)(
        "button",
        {
          type: "button",
          className: "pp-menu-item",
          role: "menuitem",
          "data-open": isOpen ? "true" : "false",
          "aria-haspopup": "menu",
          "aria-expanded": isOpen ? "true" : "false",
          ref: (el) => {
            if (el && isOpen) itemRef.current = el;
          },
          onClick: (event) => {
            event.stopPropagation();
            itemRef.current = event.currentTarget;
            onOpen(openPath.slice(0, depth - 1).concat([node.id]));
          }
        },
        /* @__PURE__ */ (0, import_react3.createElement)("span", { className: "pp-menu-label" }, zh[node.labelKey]),
        /* @__PURE__ */ (0, import_react3.createElement)("span", { className: "pp-menu-arrow", "aria-hidden": "true" }, "\u203A")
      ), isOpen ? /* @__PURE__ */ (0, import_react3.createElement)(
        MenuTree,
        {
          items: node.children,
          openPath,
          onOpen,
          onPick,
          depth: depth + 1,
          pos: childPos
        }
      ) : null);
    }
    const hash = actionHash(node.action);
    return /* @__PURE__ */ (0, import_react3.createElement)(
      "a",
      {
        key: node.id,
        className: "pp-menu-item",
        role: "menuitem",
        href: hash || "#",
        onClick: (event) => {
          event.preventDefault();
          onPick(node, hash);
        }
      },
      /* @__PURE__ */ (0, import_react3.createElement)("span", { className: "pp-menu-label" }, zh[node.labelKey])
    );
  }));
}
function parseHash(raw) {
  const source = raw === void 0 ? typeof location !== "undefined" ? location.hash : "" : raw;
  const clean = String(source || "#/overview").replace(/^#\/?/, "");
  const qAt = clean.indexOf("?");
  const pathPart = qAt >= 0 ? clean.slice(0, qAt) : clean;
  const query = qAt >= 0 ? clean.slice(qAt + 1) : "";
  const [first, ...rest] = pathPart.split("/");
  if (PARAM_ROUTES.indexOf(first) >= 0) {
    return { name: first, arg: rest.length ? decodeURIComponent(rest.join("/")) : "", query };
  }
  if (ROUTES.some((r) => r.name === first)) return { name: first, arg: "", query };
  return { name: "overview", arg: "", query };
}
function routeHref(item, route) {
  if (PARAM_ROUTES.indexOf(item.name) >= 0 && route && route.arg) {
    return item.hash + "/" + encodeURIComponent(route.arg);
  }
  return item.hash;
}
function searchHash(keyword) {
  const q = String(keyword === void 0 || keyword === null ? "" : keyword).trim();
  return q === "" ? "#/search" : "#/search?q=" + encodeURIComponent(q);
}
function groupOfRoute(name) {
  const hit = NAV_GROUPS.find((g) => g.routes.indexOf(name) >= 0);
  return hit || NAV_GROUPS[0];
}
function routesOfGroup(group) {
  if (!group || !Array.isArray(group.routes)) return [];
  return group.routes.map((name) => ROUTES.find((r) => r.name === name)).filter(Boolean);
}
function readSetting(key, fallback) {
  try {
    if (typeof localStorage === "undefined") return fallback;
    const value = localStorage.getItem(key);
    return value === null || value === void 0 || value === "" ? fallback : value;
  } catch {
    return fallback;
  }
}
function writeSetting(key, value) {
  try {
    if (typeof localStorage !== "undefined") localStorage.setItem(key, value);
  } catch {
  }
}
function nextTheme(theme) {
  return theme === "dark" ? "light" : "dark";
}
function syncTheme(theme) {
  if (typeof document === "undefined" || typeof document.querySelectorAll !== "function") return;
  const nodes = document.querySelectorAll(".pp-scope");
  for (const el of nodes) {
    if (el && typeof el.setAttribute === "function") el.setAttribute("data-theme", theme);
  }
}
function useHashRoute() {
  const [route, setRoute] = (0, import_react3.useState)(() => parseHash());
  (0, import_react3.useEffect)(() => {
    const onChange = () => setRoute(parseHash());
    if (typeof window !== "undefined" && typeof window.addEventListener === "function") {
      window.addEventListener("hashchange", onChange);
      return () => window.removeEventListener("hashchange", onChange);
    }
    return void 0;
  }, []);
  return route;
}
function Placeholder({ route }) {
  const title = zh["placeholder.title"] + ": " + route.name + (route.arg ? "/" + route.arg : "");
  return /* @__PURE__ */ (0, import_react3.createElement)("div", { className: "pp-page" }, /* @__PURE__ */ (0, import_react3.createElement)("div", { className: "pp-empty" }, /* @__PURE__ */ (0, import_react3.createElement)("div", { className: "pp-card-title" }, title), /* @__PURE__ */ (0, import_react3.createElement)("div", null, zh["placeholder.body"]), /* @__PURE__ */ (0, import_react3.createElement)("div", { className: "pp-meta" }, zh["placeholder.hint"])));
}
var PAGE_DESC = (name) => zh["aside.page." + name] || zh["aside.noContext"];
function PostApiBody({ useTabInfo }) {
  const route = useHashRoute();
  const [theme, setTheme] = (0, import_react3.useState)(() => readSetting(THEME_KEY, "light"));
  const [env, setEnv] = (0, import_react3.useState)(() => readSetting(ENV_KEY, ""));
  const [keyword, setKeyword] = (0, import_react3.useState)("");
  const [helpOpen, setHelpOpen] = (0, import_react3.useState)(false);
  const [menuOpen, setMenuOpen] = (0, import_react3.useState)(false);
  const [menuPath, setMenuPath] = (0, import_react3.useState)([]);
  const [menuPos, setMenuPos] = (0, import_react3.useState)(null);
  const menuBtnRef = (0, import_react3.useRef)(null);
  const shellRef = (0, import_react3.useRef)(null);
  const railRefs = (0, import_react3.useRef)({});
  const [railMenu, setRailMenu] = (0, import_react3.useState)("");
  const [railMenuPos, setRailMenuPos] = (0, import_react3.useState)(null);
  const Page = pageRegistry.get(route.name);
  const active = ROUTES.find((r) => r.name === route.name) || ROUTES[0];
  const activeGroup = groupOfRoute(route.name);
  const api = typeof window !== "undefined" ? window.__postapiApi : void 0;
  (0, import_react3.useEffect)(() => {
    const onKey = (event) => {
      if (!event) return;
      if (event.key === "Escape") {
        if (menuPath.length > 0) setMenuPath(menuPath.slice(0, -1));
        else setMenuOpen(false);
        setHelpOpen(false);
        setRailMenu("");
      }
    };
    const onDown = (event) => {
      const target = event && event.target;
      if (!target || !shellRef.current) return;
      if (typeof shellRef.current.contains === "function" && shellRef.current.contains(target)) {
        if (target.closest && (target.closest(".pp-rail") || target.closest(".pp-sider") || target.closest(".pp-help-card") || target.closest(".pp-menu-anchor"))) return;
      }
      setHelpOpen(false);
      setMenuOpen(false);
      setMenuPath([]);
      setRailMenu("");
    };
    if (typeof window !== "undefined" && typeof window.addEventListener === "function") {
      window.addEventListener("keydown", onKey);
      window.addEventListener("mousedown", onDown);
      return () => {
        window.removeEventListener("keydown", onKey);
        window.removeEventListener("mousedown", onDown);
      };
    }
    return void 0;
  }, [menuPath]);
  (0, import_react3.useEffect)(() => {
    setHelpOpen(false);
  }, [route.name, route.arg]);
  (0, import_react3.useEffect)(() => {
    setRailMenu("");
  }, [route.name, route.arg]);
  const toggleTheme = () => {
    const next = nextTheme(theme);
    writeSetting(THEME_KEY, next);
    syncTheme(next);
    setTheme(next);
  };
  const pickEnv = (event) => {
    const value = event && event.target ? event.target.value : "";
    writeSetting(ENV_KEY, value);
    setEnv(value);
  };
  const goto = (hash) => {
    if (typeof location !== "undefined") location.hash = hash;
  };
  const onSearchKey = (event) => {
    if (!event || event.key !== "Enter") return;
    const q = String(keyword === void 0 || keyword === null ? "" : keyword).trim();
    if (q === "") return;
    goto(searchHash(q));
  };
  const toggleHelp = () => setHelpOpen((prev) => !prev);
  const toggleRailMenu = (group, el) => {
    const same = railMenu === group.id;
    const node = el || railRefs.current[group.id];
    if (!same && node && typeof node.getBoundingClientRect === "function") {
      const r = node.getBoundingClientRect();
      const limit = (typeof window !== "undefined" ? window.innerHeight : 800) - 16;
      setRailMenuPos({ top: Math.round(Math.max(8, Math.min(r.top, limit - 12 * 32))), left: Math.round(r.right + 4) });
    }
    setRailMenu(same ? "" : group.id);
  };
  const railMenuItems = (group) => routesOfGroup(group).map((item) => ({
    id: item.name,
    labelKey: item.labelKey,
    action: { kind: "route", hash: routeHref(item, route) }
  }));
  const pickRailRoute = (node, hash) => {
    setRailMenu("");
    if (hash) goto(hash);
  };
  const openNewMenu = (ref) => {
    if (!menuOpen && ref && ref.current && typeof ref.current.getBoundingClientRect === "function") {
      const r = ref.current.getBoundingClientRect();
      const w = 200;
      setMenuPos({ top: Math.round(r.bottom + 4), left: Math.round(Math.max(8, r.right - w)) });
    }
    setMenuOpen(!menuOpen);
    setMenuPath([]);
  };
  const pickMenuItem = (node, hash) => {
    setMenuOpen(false);
    setMenuPath([]);
    if (hash) goto(hash);
  };
  return /* @__PURE__ */ (0, import_react3.createElement)("div", { className: "pp-scope pp-workbench-v2", "data-theme": theme, "data-route": route.name, ref: shellRef }, /* @__PURE__ */ (0, import_react3.createElement)("div", { className: "pp-rail" }, /* @__PURE__ */ (0, import_react3.createElement)("div", { className: "pp-rail-col" }, /* @__PURE__ */ (0, import_react3.createElement)("div", { className: "pp-rail-logo" }, /* @__PURE__ */ (0, import_react3.createElement)(Icon, { name: "layers", size: 20 })), NAV_GROUPS.map((group) => /* @__PURE__ */ (0, import_react3.createElement)("span", { key: group.id, className: "pp-menu-anchor" }, /* @__PURE__ */ (0, import_react3.createElement)(
    "button",
    {
      className: "pp-rail-item",
      type: "button",
      ref: (el) => {
        if (el) railRefs.current[group.id] = el;
      },
      "data-active": activeGroup.id === group.id ? "true" : "false",
      "aria-haspopup": "menu",
      "aria-expanded": railMenu === group.id ? "true" : "false",
      title: zh[group.labelKey],
      onClick: (event) => {
        event.stopPropagation();
        toggleRailMenu(group, event.currentTarget);
      }
    },
    /* @__PURE__ */ (0, import_react3.createElement)(Icon, { name: group.icon, size: 20 }),
    /* @__PURE__ */ (0, import_react3.createElement)("span", { className: "pp-rail-label" }, zh[group.labelKey])
  ), railMenu === group.id ? /* @__PURE__ */ (0, import_react3.createElement)(
    MenuTree,
    {
      items: railMenuItems(group),
      openPath: [],
      pos: railMenuPos,
      onOpen: () => {
      },
      onPick: pickRailRoute
    }
  ) : null)), /* @__PURE__ */ (0, import_react3.createElement)("div", { className: "pp-rail-divider" }), /* @__PURE__ */ (0, import_react3.createElement)("div", { className: "pp-rail-foot" }, /* @__PURE__ */ (0, import_react3.createElement)("a", { className: "pp-rail-foot-item", href: "#/settings", "aria-label": zh["nav.settings"] }, /* @__PURE__ */ (0, import_react3.createElement)(Icon, { name: "gear", size: 18 }), /* @__PURE__ */ (0, import_react3.createElement)("span", { className: "pp-rail-label" }, zh["nav.settings"])), /* @__PURE__ */ (0, import_react3.createElement)(
    "button",
    {
      className: "pp-rail-foot-item",
      type: "button",
      onClick: toggleTheme,
      "aria-label": theme === "dark" ? zh["topbar.themeLight"] : zh["topbar.themeDark"]
    },
    /* @__PURE__ */ (0, import_react3.createElement)(Icon, { name: theme === "dark" ? "moon" : "sun", size: 18 }),
    /* @__PURE__ */ (0, import_react3.createElement)("span", { className: "pp-rail-label" }, zh["topbar.theme"])
  )))), /* @__PURE__ */ (0, import_react3.createElement)("div", { className: "pp-workbench-main" }, /* @__PURE__ */ (0, import_react3.createElement)("header", { className: "pp-topbar" }, /* @__PURE__ */ (0, import_react3.createElement)("span", { className: "pp-topbar-brand" }, /* @__PURE__ */ (0, import_react3.createElement)(Icon, { name: "layers", size: 16 }), /* @__PURE__ */ (0, import_react3.createElement)("span", null, zh["type.label"])), /* @__PURE__ */ (0, import_react3.createElement)("span", { className: "pp-crumb" }, zh[activeGroup.labelKey], /* @__PURE__ */ (0, import_react3.createElement)("span", { className: "pp-crumb-sep" }, "/"), zh[active.labelKey]), /* @__PURE__ */ (0, import_react3.createElement)("span", { className: "pp-topbar-spacer" }), /* @__PURE__ */ (0, import_react3.createElement)(
    "input",
    {
      className: "pp-input pp-input-sm pp-topbar-search",
      type: "search",
      value: keyword,
      placeholder: zh["topbar.searchPlaceholder"],
      "aria-label": zh["topbar.search"],
      onChange: (event) => setKeyword(event.target.value),
      onKeyDown: onSearchKey
    }
  ), /* @__PURE__ */ (0, import_react3.createElement)("span", { className: "pp-menu-anchor" }, /* @__PURE__ */ (0, import_react3.createElement)(
    "button",
    {
      className: "pp-btn pp-btn-sm pp-btn-primary",
      type: "button",
      ref: menuBtnRef,
      "aria-haspopup": "menu",
      "aria-expanded": menuOpen ? "true" : "false",
      onClick: () => openNewMenu(menuBtnRef)
    },
    zh["topbar.new"]
  ), menuOpen ? /* @__PURE__ */ (0, import_react3.createElement)(
    MenuTree,
    {
      items: NEW_MENU,
      openPath: menuPath,
      pos: menuPos,
      onOpen: (path) => setMenuPath(path),
      onPick: pickMenuItem
    }
  ) : null), /* @__PURE__ */ (0, import_react3.createElement)(
    "select",
    {
      className: "pp-select pp-input-sm",
      value: env,
      onChange: pickEnv,
      title: zh["topbar.env"],
      "aria-label": zh["topbar.env"]
    },
    /* @__PURE__ */ (0, import_react3.createElement)("option", { value: "" }, zh["topbar.envDefault"])
  ), /* @__PURE__ */ (0, import_react3.createElement)(
    "button",
    {
      className: "pp-icon-btn",
      type: "button",
      onClick: toggleTheme,
      title: zh["topbar.themeHint"],
      "aria-label": zh["topbar.themeHint"]
    },
    /* @__PURE__ */ (0, import_react3.createElement)(Icon, { name: theme === "dark" ? "moon" : "sun", size: 18 })
  ), /* @__PURE__ */ (0, import_react3.createElement)(
    "button",
    {
      className: "pp-icon-btn",
      type: "button",
      onClick: () => goto("#/settings"),
      title: zh["topbar.settings"],
      "aria-label": zh["topbar.settings"]
    },
    /* @__PURE__ */ (0, import_react3.createElement)(Icon, { name: "gear", size: 18 })
  ), /* @__PURE__ */ (0, import_react3.createElement)(
    "button",
    {
      className: "pp-icon-btn",
      type: "button",
      onClick: toggleHelp,
      "data-active": helpOpen ? "true" : "false",
      title: zh["aside.about"],
      "aria-label": zh["aside.about"]
    },
    /* @__PURE__ */ (0, import_react3.createElement)(Icon, { name: "help", size: 18 })
  )), /* @__PURE__ */ (0, import_react3.createElement)("div", { className: "pp-shell" }, /* @__PURE__ */ (0, import_react3.createElement)("main", { className: "pp-main-v2" }, /* @__PURE__ */ (0, import_react3.createElement)("div", { className: "pp-tabbar", role: "tablist", "aria-label": zh[active.labelKey] }, /* @__PURE__ */ (0, import_react3.createElement)(
    "button",
    {
      type: "button",
      className: "pp-tabbar-item",
      role: "tab",
      "data-active": "true",
      "aria-selected": "true"
    },
    /* @__PURE__ */ (0, import_react3.createElement)("span", { className: "pp-sider-label" }, zh[active.labelKey])
  )), helpOpen ? /* @__PURE__ */ (0, import_react3.createElement)("div", { className: "pp-help-card", role: "dialog", "aria-label": zh["aside.about"] }, /* @__PURE__ */ (0, import_react3.createElement)("div", { className: "pp-help-card-head" }, /* @__PURE__ */ (0, import_react3.createElement)("span", { className: "pp-help-card-title" }, zh["aside.about"]), /* @__PURE__ */ (0, import_react3.createElement)(
    "button",
    {
      type: "button",
      className: "pp-icon-btn",
      onClick: () => setHelpOpen(false),
      "aria-label": zh["aside.shortcuts"]
    },
    /* @__PURE__ */ (0, import_react3.createElement)(Icon, { name: "close", size: 14 })
  )), /* @__PURE__ */ (0, import_react3.createElement)("div", { className: "pp-help" }, PAGE_DESC(route.name))) : null, Page ? /* @__PURE__ */ (0, import_react3.createElement)(Page, { route, api }) : /* @__PURE__ */ (0, import_react3.createElement)(Placeholder, { route })))));
}

// src/client/shell/ApiTitle.js
function ApiTitle({ useTabInfo }) {
  const { tab } = useTabInfo();
  return /* @__PURE__ */ (0, import_react.createElement)("span", { className: "pp-topbar-title", style: { display: "inline-flex", alignItems: "center", gap: "var(--sp-1)" } }, /* @__PURE__ */ (0, import_react.createElement)(
    "svg",
    {
      viewBox: "0 0 64 64",
      width: 14,
      height: 14,
      "aria-hidden": "true",
      className: "pp-accent",
      style: { display: "block", flexShrink: 0 }
    },
    /* @__PURE__ */ (0, import_react.createElement)("path", { d: "M6 50 L54 26 L6 8 L6 24 L36 26 L6 28 Z", fill: "currentColor" })
  ), /* @__PURE__ */ (0, import_react.createElement)("span", { className: "pp-ellipsis" }, tab.title));
}

// src/client/shell/EndpointSource.js
var import_react4 = require("react");

// src/client/shell/EndpointMention.js
var ENDPOINT_SCHEME = "postapi-endpoint";
var ENDPOINT_RULE_ID = "postapiEndpoint";
var MENTION_RE = new RegExp(
  "@\\[([^\\]\\n]{1,120})\\]\\(" + ENDPOINT_SCHEME + ':\\/\\/([^\\/\\s)]{1,128})\\/([^\\/\\)\\s]{1,128})(?: "([^"\\n]{0,200})")?\\)',
  "g"
);
function safeMentionText(value, fallback) {
  const cleaned = String(value ?? "").replace(/[\[\]()"\n\r]/g, " ").replace(/\s+/g, " ").trim();
  return cleaned || fallback;
}
function makeEndpointRef(item) {
  const it = item && typeof item === "object" ? item : {};
  return JSON.stringify({
    p: String(it.projectId ?? ""),
    e: String(it.id ?? ""),
    n: String(it.name ?? ""),
    m: String(it.method ?? "GET"),
    u: String(it.url ?? "")
  });
}
function readEndpointRef(ref) {
  try {
    const v = JSON.parse(String(ref ?? ""));
    if (!v || typeof v !== "object") return null;
    if (typeof v.e !== "string" || v.e === "") return null;
    return {
      p: typeof v.p === "string" ? v.p : "",
      e: v.e,
      n: typeof v.n === "string" ? v.n : "",
      m: typeof v.m === "string" && v.m !== "" ? v.m : "GET",
      u: typeof v.u === "string" ? v.u : ""
    };
  } catch {
    return null;
  }
}
function endpointMention(payload) {
  const it = payload || {};
  const label = safeMentionText(it.n, safeMentionText(it.e, "\u63A5\u53E3"));
  const head = "@[" + label + "](" + ENDPOINT_SCHEME + "://" + encodeURIComponent(it.p ?? "") + "/" + encodeURIComponent(it.e ?? "") + ")";
  const url = safeMentionText(it.u, "");
  const title = url === "" ? "" : [safeMentionText(it.m, "GET"), url].filter(Boolean).join(" ");
  return title === "" ? head : head.slice(0, -1) + ' "' + title + '")';
}
function nextEndpointMention(text, from) {
  const source = String(text ?? "");
  MENTION_RE.lastIndex = Math.max(0, from | 0);
  for (let m = MENTION_RE.exec(source); m !== null; m = MENTION_RE.exec(source)) {
    const prev = m.index > 0 ? source.charAt(m.index - 1) : "";
    if (!(prev === "" || /\s/.test(prev))) continue;
    const raw = m[4] === void 0 ? "" : m[4];
    const sep = raw.indexOf(" ");
    return {
      start: m.index,
      end: m.index + m[0].length,
      data: {
        label: m[1],
        projectId: m[2],
        endpointId: m[3],
        method: sep >= 0 ? raw.slice(0, sep) : raw,
        url: sep >= 0 ? raw.slice(sep + 1) : ""
      }
    };
  }
  return void 0;
}
var endpointReferenceRule = {
  id: ENDPOINT_RULE_ID,
  order: 20,
  match(text, from) {
    const hit = nextEndpointMention(text, from);
    return hit === void 0 ? void 0 : { id: ENDPOINT_RULE_ID, ...hit };
  }
};
var CACHE_TTL_MS = 15e3;
var MAX_CANDIDATES = 50;
var cache = { at: 0, promise: null };
function loadEndpointIndex() {
  const api = typeof window !== "undefined" ? window.__postapiApi : void 0;
  if (!api || !api.storage || typeof api.storage.listEndpoints !== "function") return Promise.resolve([]);
  if (cache.promise && Date.now() - cache.at < CACHE_TTL_MS) return cache.promise;
  const promise = Promise.resolve().then(() => api.storage.listEndpoints()).then((items) => {
    cache.at = Date.now();
    return Array.isArray(items) ? items : [];
  }).catch(() => {
    if (cache.promise === promise) {
      cache.promise = null;
      cache.at = 0;
    }
    return [];
  });
  cache.at = Date.now();
  cache.promise = promise;
  return promise;
}
function byProjectThenName(a, b) {
  const p = String(a.projectName || "").localeCompare(String(b.projectName || ""), "zh-Hans-CN");
  if (p !== 0) return p;
  return String(a.name || "").localeCompare(String(b.name || ""), "zh-Hans-CN");
}
function createEndpointTriggerSource(deps) {
  const open = deps && typeof deps.openEndpoint === "function" ? deps.openEndpoint : () => {
  };
  const icon = deps && deps.icon !== void 0 ? deps.icon : void 0;
  return {
    trigger: "@",
    name: "postapi",
    // '@' 组序：官方 reference 组缺省 0，本组排其后（菜单里文件/会话在前，接口在后）。
    order: 1,
    // 分组标题用候选的 section（项目名）承载，来源标题行让位给 section。
    showGroupTitle: false,
    async candidates(_session, { query, signal } = {}) {
      const items = await loadEndpointIndex();
      if (signal && signal.aborted) return [];
      const q = String(query ?? "").trim().toLowerCase();
      const matched = q === "" ? items : items.filter((it) => String(it.name ?? "").toLowerCase().includes(q) || String(it.url ?? "").toLowerCase().includes(q));
      return matched.slice().sort(byProjectThenName).slice(0, MAX_CANDIDATES).map((it) => ({
        name: String(it.name ?? "") || String(it.id ?? ""),
        description: String(it.method ?? "GET") + " " + String(it.url ?? "") + " \xB7 " + String(it.projectName ?? ""),
        ...icon !== void 0 ? { icon } : {},
        section: String(it.projectName ?? "") || void 0,
        value: makeEndpointRef(it)
      }));
    },
    warm() {
      loadEndpointIndex().catch(() => {
      });
    },
    onPick({ candidate } = {}) {
      const payload = readEndpointRef(candidate && candidate.value);
      if (!payload) return void 0;
      return {
        insert: {
          source: "postapi",
          ref: candidate.value,
          label: payload.n || payload.e,
          appearance: "file",
          clipboardText: endpointMention(payload)
        }
      };
    },
    openReference(_session, { ref } = {}) {
      const payload = readEndpointRef(ref);
      if (!payload) return false;
      open(payload.p, payload.e);
      return true;
    },
    codec: {
      clipboardText(ref) {
        const payload = readEndpointRef(ref);
        return payload ? endpointMention(payload) : "";
      },
      async serialize(ref) {
        const payload = readEndpointRef(ref);
        if (!payload) throw new Error("postapi endpoint reference payload unreadable: " + String(ref).slice(0, 64));
        return endpointMention(payload);
      }
    }
  };
}

// src/client/shell/EndpointSource.js
function ComposerBadge(props) {
  const sessionId = props && props.sessionId;
  const inputActions = props && props.inputActions;
  (0, import_react4.useEffect)(() => {
    if (typeof window === "undefined") return void 0;
    if (typeof sessionId !== "string" || sessionId === "" || !inputActions) return void 0;
    window.__postapiComposer = { sessionId, inputActions };
    return () => {
      if (window.__postapiComposer && window.__postapiComposer.sessionId === sessionId) {
        delete window.__postapiComposer;
      }
    };
  }, [sessionId, inputActions]);
  return (0, import_react4.createElement)("svg", {
    viewBox: "0 0 64 64",
    width: 16,
    height: 16,
    "aria-hidden": true,
    style: { display: "block", pointerEvents: "none" }
  }, (0, import_react4.createElement)("path", { d: "M6 50 L54 26 L6 8 L6 24 L36 26 L6 28 Z", fill: "currentColor" }));
}
function RefGlyph() {
  return (0, import_react4.createElement)("svg", {
    viewBox: "0 0 16 16",
    width: 12,
    height: 12,
    "aria-hidden": true,
    style: { display: "block", flexShrink: 0 }
  }, (0, import_react4.createElement)("path", {
    d: "M4 1.5h5L12.5 5v9a.5.5 0 0 1-.5.5H4a.5.5 0 0 1-.5-.5v-12a.5.5 0 0 1 .5-.5Z",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.2,
    strokeLinejoin: "round"
  }));
}
function EndpointReference(props) {
  const node = props && props.node;
  const data = node && node.data || {};
  const raw = props && props.raw;
  const open = props && props.openEndpoint;
  const interactive = props && props.interactive === true && typeof open === "function";
  const children = [
    (0, import_react4.createElement)(RefGlyph, { key: "glyph" }),
    (0, import_react4.createElement)("span", { key: "label", className: "pp-ref-chip-label" }, String(data.label ?? ""))
  ];
  return (0, import_react4.createElement)("span", {
    className: "pp-ref-chip",
    title: String(raw ?? ""),
    role: interactive ? "button" : void 0,
    onClick: interactive ? () => {
      let projectId = String(data.projectId ?? "");
      let endpointId = String(data.endpointId ?? "");
      try {
        projectId = decodeURIComponent(projectId);
      } catch {
      }
      try {
        endpointId = decodeURIComponent(endpointId);
      } catch {
      }
      open(projectId, endpointId);
    } : void 0
  }, children);
}
function installEndpointReferences(ctx) {
  if (typeof window !== "undefined" && ctx.sessions && typeof ctx.sessions.scope === "function") {
    window.__postapiSessions = ctx.sessions;
  }
  const openEndpoint = (projectId, endpointId) => {
    if (typeof location !== "undefined") {
      try {
        location.hash = "#/doc/" + encodeURIComponent(String(endpointId ?? ""));
      } catch {
      }
    }
    try {
      ctx.sidebarRight.openTab(POSTAPI_KIND);
    } catch (err) {
      console.warn("[dsh-postapi] \u63A5\u53E3\u5F15\u7528\u6253\u5F00\u9875\u7B7E\u5931\u8D25\uFF1A", err && err.message);
    }
  };
  const disposeRule = ctx.uiConversation.userText.register(endpointReferenceRule);
  const disposeNode = ctx.slots.inject("conversation.user.text.node", () => ctx.slots.register(
    {
      name: "conversation.user.text.node",
      key: ENDPOINT_RULE_ID,
      priority: 100,
      inject: () => ({ openEndpoint })
    },
    EndpointReference
  ));
  const disposeSource = ctx.inputTriggers.registerSource(
    createEndpointTriggerSource({ openEndpoint, icon: PostApiIcon })
  );
  return () => {
    disposeSource();
    disposeNode();
    disposeRule();
    if (typeof window !== "undefined" && window.__postapiSessions === ctx.sessions) {
      delete window.__postapiSessions;
    }
    if (typeof window !== "undefined" && window.__postapiComposer) {
      delete window.__postapiComposer;
    }
  };
}

// src/client/pages/design-tokens.css
var design_tokens_default = `/* ============================================================
   dsh-postapi \u8BBE\u8BA1 token
   \u5C3A\u5BF8\u7EDF\u4E00\u5728 token \u5C42\uFF1A\u63A7\u4EF6 --ctl-h / \u8868\u884C --row-h / \u80F6\u56CA --pill-h
   \u9875\u9762\u6837\u5F0F\u6240\u6709\u9AD8\u5EA6\u58F0\u660E\u5FC5\u987B\u5F15\u7528\u4E0A\u8FF0 token\uFF08__tests__/heights.test.js \u9759\u6001\u68C0\u67E5\uFF09
   \u5BC6\u5EA6\u57FA\u8C03\uFF1A\u5DE5\u4F5C\u53F0\u98CE\u683C\u2014\u20141px \u8FB9\u6846\u5206\u533A\u3001\u5361\u7247\u5316\u3001\u6D6E\u5C42\u624D\u6295\u9634\u5F71
   ============================================================ */

.pp-scope {
  /* \u2014\u2014 \u5B57\u4F53\uFF08\u7CFB\u7EDF\u5B57\u4F53\u6808\uFF09\u2014\u2014 */
  --font-sans: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, "PingFang SC", "Microsoft YaHei", sans-serif;
  --font-mono: ui-monospace, SFMono-Regular, "SF Mono", Menlo, Consolas, "Liberation Mono", monospace;

  /* \u2014\u2014 \u5B57\u9636\uFF0812/14/15/16/17/18/20/22\uFF09\u2014\u2014
     13px \u4FDD\u7559\u662F\u56E0\u4E3A\u65E2\u6709\u9875\u9762\u7528\u5B83\u505A\u8F85\u52A9\u6587\u672C\uFF0C\u4E0D\u65B0\u5F15\u5165\u3002 */
  --fs-12: 12px;
  --fs-13: 13px;
  --fs-14: 14px;
  --fs-15: 15px;
  --fs-16: 16px;
  --fs-17: 17px;
  --fs-18: 18px;
  --fs-20: 20px;
  --fs-22: 22px;
  --fs-24: 24px;
  --fw-regular: 400;
  --fw-medium: 500;
  --fw-semibold: 600;

  /* \u2014\u2014 \u884C\u9AD8\uFF08\u56FA\u5B9A\u503C\uFF0C\u4E0D\u7528\u500D\u6570\uFF09\u2014\u2014 */
  /* \u56FE\u8868\u4E13\u7528\u5B57\u9636\uFF1ASVG \u91CC\u7684\u5C0F\u5B57\uFF08\u56FE\u4F8B/\u6807\u8BB0\uFF09\u6BD4\u6B63\u6587\u66F4\u5C0F\uFF0C\u4F46\u4ECD\u8D70 token \u4E0D\u5199\u5B57\u9762\u91CF */
  --fs-chart: 10px;
  --lh-18: 18px;
  --lh-20: 20px;
  --lh-22: 22px;
  --lh-24: 24px;

  /* \u2014\u2014 \u5C3A\u5BF8\u7EDF\u4E00 token \u2014\u2014 */
  /* \u2014\u2014 \u63A7\u4EF6\u5C3A\u5BF8\uFF1A\u5168\u7AD9\u552F\u4E00\u523B\u5EA6 \u2014\u2014
     \u7528\u6237\u8981\u6C42\u300C\u8F93\u5165\u6846\u548C\u6309\u94AE\u4E00\u6837\u5927\uFF0C\u5B8C\u5168\u7EDF\u4E00\u590D\u7528\u300D\u3002\u5E38\u89C1\u5C3A\u5BF8\u4F53\u7CFB\u6709 24/32/40 \u4E09\u6863
     \uFF08input 22 / \u56FE\u6807\u6309\u94AE 24 / \u4E0B\u62C9\u4E0E\u4E3B\u6309\u94AE 32\uFF09\uFF0C\u4F46\u540C\u4E00\u884C\u5185\u6DF7\u6392\u4F1A\u663E\u53C2\u5DEE\u3002
     \u6545\u8FD9\u91CC\u628A**\u6240\u6709\u53EF\u4EA4\u4E92\u63A7\u4EF6**\u6536\u655B\u5230 --ctl-h(32) \u4E00\u6863\uFF1A
       --ctl-h     32  \u6309\u94AE / \u8F93\u5165\u6846 / \u4E0B\u62C9 / \u56FE\u6807\u6309\u94AE / \u5206\u6BB5\u63A7\u4EF6 / \u83DC\u5355\u9879
       --ctl-h-sm  32  \u5386\u53F2\u517C\u5BB9\u522B\u540D\uFF08\u4E0D\u518D\u4EA7\u751F\u7B2C\u4E8C\u6863\u9AD8\u5EA6\uFF09
       --ctl-h-lg  40  \u4EC5\u5DE6\u9762\u677F\u9879\u76EE\u540D\u884C\uFF08\u975E\u63A7\u4EF6\uFF0C\u662F\u884C\u5BB9\u5668\uFF09
     --ctl-h-sm \u4E0E --hit \u4FDD\u6301 token \u5B58\u5728\uFF08heights/ui-audit \u767D\u540D\u5355\u4F9D\u8D56\uFF09\uFF0C\u503C\u7EDF\u4E00\u4E3A 32\u3002 */
  --ctl-h: 32px;         /* \u552F\u4E00\u63A7\u4EF6\u9AD8\u5EA6 */
  --ctl-h-sm: 32px;      /* \u5386\u53F2\u522B\u540D\uFF0C\u503C = --ctl-h\uFF08\u4E0D\u518D\u6709 24px \u7B2C\u4E8C\u6863\uFF09 */
  --ctl-h-lg: 40px;      /* \u5DE6\u9762\u677F\u9879\u76EE\u540D\u884C\u7B49\u975E\u63A7\u4EF6\u884C */
  --row-h: 32px;         /* \u8868\u683C/\u5217\u8868\u884C 32px\uFF08\u539F 36px \u504F\u677E\uFF09 */
  --tree-row-h: 29px;    /* \u6811\u666E\u901A\u884C 29px\uFF08\u539F 22px\uFF09 */
  --tree-group-h: 35px;  /* \u6811\u5206\u7EC4\u884C 35px\uFF08\u539F\u4E0E\u666E\u901A\u884C\u540C\u4E3A 22px\uFF09 */
  /* \u80F6\u56CA / \u65B9\u6CD5\u5FBD\u6807\uFF1A**\u552F\u4E00\u5141\u8BB8\u5C0F\u4E8E\u63A7\u4EF6\u9AD8\u5EA6\u7684\u4E00\u6863**\u2014\u2014\u5B83\u662F\u884C\u5185\u6807\u8BB0\uFF0C
     \u5D4C\u5728 32px \u8868\u683C\u884C\u4E0E 32px \u8F93\u5165\u6846\u65C1\u8FB9\uFF0C22px \u624D\u4E0D\u663E\u5F97\u6BD4\u6587\u5B57\u91CD\u3002
     \u6240\u6709\u53EF\u4EA4\u4E92\u63A7\u4EF6\uFF08\u6309\u94AE/\u8F93\u5165\u6846/\u4E0B\u62C9/\u56FE\u6807\u6309\u94AE\uFF09\u4E00\u5F8B --ctl-h(32)\uFF0C\u4E0D\u7528\u8FD9\u4E00\u6863\u3002 */
  --pill-h: 22px;
  /* \u573A\u666F\u9875\u7B7E\u6761\u4E25\u683C 48px */
  --tabbar-lg: 48px;
  /* \u62A5\u544A\u8868\u5934 50px */
  --toolbar-h: 50px;
  --topbar-h: 40px;      /* \u9876\u680F\u5B9E\u6D4B\u9AD8 40px\uFF08\u539F 48px\uFF09 */
  --tabbar-h: 44px;      /* \u4E3B\u9875\u7B7E\u6761\u9AD8\u5EA6 44px */
  --sider-w: 270px;      /* \u5DE6\u9762\u677F\u5B9E\u6D4B\u5BBD 270px\uFF08\u539F 240px\uFF09 */
  --sider-pad: 20px;     /* \u5DE6\u9762\u677F\u5185\u8FB9\u8DDD 20px */
  /* \u5DE6\u9762\u677F\u9876\u90E8\u6574\u4F53\u9AD8\u5EA6 56 = 8 padding + 40 \u9879\u76EE\u540D\u884C + 8 \u95F4\u9699\uFF08\u4E94\u8F6E\u4FEE\u6B63\uFF09\u3002
     \u6CE8\u610F\uFF1A\u641C\u7D22\u884C\u672C\u8EAB\u662F --ctl-h(32)\uFF0C\u9879\u76EE\u540D\u884C\u662F --ctl-h-lg(40)\uFF0C\u672C token \u53EA\u662F\u4E24\u8005\u4E4B\u548C\u7684
     \u8BED\u4E49\u5360\u4F4D\uFF0C\u4E0D\u76F4\u63A5\u7528\u4E8E\u4EFB\u4F55 height\u3002 */
  --sider-top-h: 56px;
  --sider-item-h: 29px;  /* \u6811\u666E\u901A\u884C 29px\uFF08\u539F 32px\uFF09 */
  --sider-group-h: 35px; /* \u6811\u5206\u7EC4\u884C 35px\uFF08\u539F 24px\uFF09 */
  /* \u2014\u2014 \u5916\u5C42\u56FE\u6807\u8F68\uFF08\u523B\u610F\u6536\u7A84\u7684\u4E00\u5904\uFF09\u2014\u2014
     \u5E38\u89C1\u7684 80 \u5BBD\uFF08\u5185\u5C42 72 + padding 4\uFF09\u5BF9 20px \u56FE\u6807\u6765\u8BF4
     \u5DE6\u53F3\u5404\u7A7A 26px\uFF0C\u6574\u6761\u8F68\u660E\u663E\u504F\u5BBD\u3002\u7528\u6237\u660E\u786E\u8981\u6C42\u6536\u7A84\uFF0C\u6545\u538B\u5230\uFF1A
       \u8F68\u5BBD 56 = \u5185\u5C42 48 + \u5DE6\u53F3 padding 4
       \u9879 48\xD748\u3001\u5706\u89D2 8\u3001\u56FE\u6807 20\uFF08\u5360\u6BD4\u4ECE 28% \u63D0\u5230 42%\uFF09
       \u6587\u5B57 12\uFF082 \u5B57\u6807\u7B7E\u5B9E\u6D4B 24px \u5BBD\uFF0C48 \u5185\u5C42\u5DE6\u53F3\u5404\u4F59 12px\uFF09
       \u9879\u95F4\u8DDD 6\u3001logo \u533A 56
     \u82E5\u8981\u56DE\u5230 80\uFF0C\u53EA\u6539\u8FD9\u516D\u4E2A token\uFF0C\u7C7B\u89C4\u5219\u65E0\u9700\u52A8\uFF1A
       --rail-w / --rail-inner-w / --rail-item-h / --rail-gap / --rail-radius / --rail-logo-h */
  --rail-w: 56px;
  --rail-inner-w: 48px;
  --rail-item-h: 48px;
  --rail-icon: 20px;
  --rail-foot-icon: 18px;
  --rail-pad: 4px;
  --rail-gap: 6px;
  --rail-radius: 8px;
  --rail-logo-h: 56px;
  --nav-w: 240px;
  --toc-w: 240px;
  /* \u5B9E\u4F53\u6811\u9762\u677F\u4E0E\u5DE6\u9762\u677F\u540C\u5BBD */
  --panel-w: 240px;
  --panel-w-max: 320px;
  --content-max-w: 1512px; /* \u6982\u89C8\u9875\u5934 max-width */
  --page-pad: 10px;        /* \u9875\u9762\u5916\u8FB9\u8DDD */
  --layout-pad: 8px;       /* \u5E03\u5C40\u53F3/\u4E0B\u5185\u8FB9\u8DDD */
  /* \u56FE\u6807\u6309\u94AE\u547D\u4E2D\u533A\uFF1A\u4E0E --ctl-h \u540C\u9AD8\uFF0C\u4FDD\u8BC1\u300C\u6309\u94AE\u548C\u8F93\u5165\u6846\u4E00\u6837\u5927\u300D */
  --hit: 32px;
  /* \u2014\u2014 \u8C03\u8BD5\u53F0 \u2014\u2014
     70px \u9876\u680F\u6309\u94AE\u5BBD\u300195px \u53D1\u9001\u7EC4\u5BBD\u3001140px\u300C\u66F4\u591A\u300D\u83DC\u5355\u5BBD\u300110px \u9876\u680F\u6309\u94AE\u95F4\u8DDD\uFF1A
     \u8FD9\u4E94\u4E2A\u6570\u539F\u6765\u662F\u88F8\u503C\uFF0C\u8FD9\u91CC\u843D\u6210 token\uFF0CCSS \u91CC\u4E0D\u51FA\u73B0\u5B57\u9762\u91CF\u3002 */
  --debug-action-w: 70px;
  --debug-send-w: 95px;
  --debug-more-w: 140px;
  --debug-gap: 10px;
  /* \u2014\u2014 \u5F39\u5C42\u83DC\u5355 \u2014\u2014
     \u9879\u9AD8 32px\u3001\u9762\u677F\u6700\u5C0F\u5BBD 150px\u3001\u4E24\u6BB5\u5F0F\u6295\u5F71\u3002 */
  --menu-w: 200px;
  --menu-w-sm: 160px;
  --menu-item-h: 32px;
  --menu-pad: var(--sp-1);
  --shadow-menu: 0 8px 8px -4px rgba(16, 24, 40, 0.03), 0 20px 24px -4px rgba(16, 24, 40, 0.08);
  --z-menu: 40;
  --z-flyout: 30;
  --z-sticky: 9;   /* \u8C03\u8BD5\u53F0\u8BF7\u6C42\u884C sticky \u5C42\u7EA7 */
  --motion-fast: 120ms;
  --card-pad: 16px;
  --popover-w: 400px;
  --empty-w: 360px;
  /* \u5217\u5BBD\u523B\u5EA6\uFF1A\u8868\u683C\u5217 / \u56FA\u5B9A\u5BBD\u5EA6\u4E0B\u62C9\u7EDF\u4E00\u53D6\u8FD9\u516D\u6863\uFF0C\u9875\u9762\u91CC\u4E0D\u518D\u5199 width \u5B57\u9762\u91CF */
  --col-xs: 44px;
  --col-sm: 72px;
  --col-md: 96px;
  --col-lg: 120px;
  --col-xl: 150px;
  --col-2xl: 180px;
  --scrollbar: 6px;
  --seq-min-w: 620px;     /* \u65F6\u5E8F\u56FE/\u6D41\u7A0B\u56FE\u753B\u5E03\u6700\u5C0F\u53EF\u8BFB\u5BBD\u5EA6\uFF1A\u56DB\u6CF3\u9053\u6587\u5B57 1:1\uFF0C\u518D\u7A84\u7531\u5BB9\u5668\u6A2A\u6EDA */

  /* \u2014\u2014 \u56FE\u6807\u5C3A\u5BF8 \u2014\u2014 */
  --icon-sm: 14px;
  --icon: 16px;
  --icon-lg: 20px;
  --icon-xl: 24px;

  /* \u2014\u2014 \u95F4\u8DDD\u523B\u5EA6 4/8/12/16/20/24 \u2014\u2014 */
  --sp-1: 4px;
  --sp-2: 8px;
  --sp-3: 12px;
  --sp-4: 16px;
  --sp-5: 20px;
  --sp-6: 24px;

  /* \u2014\u2014 \u9875\u7B7E\uFF1Atab \u95F4\u8DDD 6px \u2014\u2014 */
  --tabs-gutter: 6px;
  /* \u6307\u793A\u6761\u9AD8\u5EA6 2px */
  --tabs-ink-h: 2px;

  /* \u2014\u2014 \u63A7\u4EF6\u5185\u8FB9\u8DDD\uFF1A\u6309\u94AE\u4E0E\u8F93\u5165\u6846\u5171\u7528\u540C\u4E00\u5957\u6A2A\u5411\u5185\u8FB9\u8DDD\uFF0C\u5BBD\u5EA6\u4E5F\u624D\u5BF9\u5F97\u4E0A \u2014\u2014 */
  --ctl-pad-x: 12px;     /* = --sp-3\uFF0C\u6309\u94AE\u4E0E\u8F93\u5165\u6846\u540C\u4E00\u5185\u8FB9\u8DDD */
  --ctl-pad-x-sm: 8px;   /* = --sp-2\uFF0C\u7D27\u51D1\u63A7\u4EF6\u540C\u4E00\u5185\u8FB9\u8DDD */
  --ctl-radius: 6px;     /* = --radius-ctl\uFF0C\u6309\u94AE/\u8F93\u5165\u6846/\u4E0B\u62C9\u540C\u4E00\u5706\u89D2 */

  /* \u2014\u2014 \u5706\u89D2\uFF1Asm/base/lg = 6/8/10 \u2014\u2014 */
  --radius-sm: 6px;
  --radius-ctl: 6px;
  --radius-card: 8px;
  --radius-lg: 10px;
  --radius-pill: 999px;
  --radius-xs: 4px; /* \u65B9\u6CD5\u5FBD\u6807\u5706\u89D2 4px */

  /* \u2014\u2014 light \u76AE\u80A4 \u2014\u2014 */
  --bg-app: #f2f4f7;     /* \u5916\u5C42\u5E95\u8272 rgb(242,244,247)\uFF08\u539F #f9fafb\uFF09 */
  --bg-surface: #ffffff;
  --bg-subtle: #f2f4f7;
  --bg-hover: #f2f4f7;
  --bg-selected: #f4f1fe;
  --bg-stripe: #f5f5f5;
  --fg: #344054;
  --fg-strong: #101828;
  --fg-secondary: #667085;
  --fg-tertiary: #98a2b3;
  --fg-on-accent: #ffffff;
  --border: #eaecf0;
  --border-strong: #d0d5dd;
  --accent: #9373ee;
  --accent-hover: #8276c9;
  --accent-tint: rgba(147, 115, 238, 0.10);
  --link: #6172f3;
  --info: #2e90fa;
  --success: #17b26a;
  --warning: #f79009;
  --error: #f04438;
  --shadow-popover: 0 4px 16px rgba(16, 24, 40, 0.08);

  /* \u2014\u2014 \u65B9\u6CD5\u5FBD\u6807\uFF08\u767D\u5B57\u5F69\u5E95\uFF0Cmono 12px \u7C97\u4F53\uFF09\u2014\u2014 */
  --method-fs: 12px;
  --method-get: #17b26a;
  --method-post: #2e90fa;
  --method-put: #f79009;
  --method-delete: #f04438;
  --method-patch: #ee46bc;
  --method-other: #06aed4;
}

.pp-scope[data-theme="dark"] {
  --bg-app: #101828;
  --bg-surface: #1d2939;
  --bg-subtle: #1d2939;
  --bg-hover: #26334a;
  --bg-selected: #2b2647;
  --bg-stripe: #232f42;
  --fg: #f9fafb;
  --fg-strong: #ffffff;
  --fg-secondary: #98a2b3;
  --fg-tertiary: #667085;
  --border: #344054;
  --border-strong: #475467;
  --accent-tint: rgba(147, 115, 238, 0.18);
  --shadow-popover: 0 4px 16px rgba(0, 0, 0, 0.4);
}

/* \u2014\u2014 \u57FA\u7840 \u2014\u2014 */
.pp-scope,
.pp-scope * {
  box-sizing: border-box;
}
.pp-scope {
  font-family: var(--font-sans);
  font-size: var(--fs-14);
  line-height: var(--lh-22);
  color: var(--fg);
  background: var(--bg-app);
}
.pp-scope ::-webkit-scrollbar {
  width: var(--scrollbar);
  /* \u6EDA\u52A8\u6761\u9AD8\u5EA6\u4E0E\u5BBD\u5EA6\u540C\u6E90\uFF1A\u7528 calc \u5305\u4E00\u5C42\uFF0C\u9AD8\u5EA6\u7EAA\u5F8B\u68C0\u67E5\u53EA\u63A5\u53D7 token \u8868\u8FBE\u5F0F */
  height: calc(var(--scrollbar) * 1);
}
.pp-scope ::-webkit-scrollbar-thumb {
  background: var(--border-strong);
  border-radius: var(--radius-pill);
}

/* \u2014\u2014 \u5DE5\u4F5C\u53F0\u9AA8\u67B6\uFF1A\u9876\u680F + \u4E09\u6BB5\u5F0F \u2014\u2014 */
.pp-workbench {
  display: grid;
  grid-template-rows: var(--topbar-h) minmax(0, 1fr);
  height: 100%;
  min-height: 0;
}
/* \u9876\u680F\uFF1A\u9AD8\u5EA6 48px\u3001\u5DE6\u53F3\u5185\u8FB9\u8DDD 50px\u3002
   50px \u5DE6\u53F3\u5185\u8FB9\u8DDD\u5728\u7A84\u5BB9\u5668\u91CC\u4F1A\u628A\u4E2D\u95F4\u641C\u7D22\u6846\u538B\u6CA1\uFF0C\u6545\u7528\u5BB9\u5668\u67E5\u8BE2\u964D\u5230 0 20px\u3002 */
.pp-topbar {
  display: flex;
  align-items: center;
  gap: var(--sp-2);
  height: var(--topbar-h);
  padding: 0 50px;
  background: var(--bg-surface);
  border-bottom: 1px solid var(--border);
}
@container ppmain (max-width: 900px) {
  .pp-topbar { padding: 0 var(--sp-5); }
}
/* \u9876\u680F\u4EA7\u54C1\u6807\u8BC6\uFF1A\u56FE\u6807 + \u540D\u79F0\uFF08\u5DE6\u4E0A\u89D2\u662F\u4EA7\u54C1\u540D\uFF0C\u4E0D\u662F\u5F53\u524D\u9875\u540D\uFF09 */
.pp-topbar-brand {
  display: inline-flex;
  align-items: center;
  gap: var(--sp-2);
  font-size: var(--fs-14);
  font-weight: var(--fw-semibold);
  color: var(--fg-strong);
  white-space: nowrap;
  flex: none;
}
.pp-topbar-title {
  font-size: var(--fs-14);
  font-weight: var(--fw-semibold);
  color: var(--fg-strong);
  white-space: nowrap;
}
.pp-topbar-spacer {
  flex: 1;
}
.pp-topbar-search {
  width: var(--nav-w);
  flex: none;
}
.pp-body-3col {
  display: grid;
  grid-template-columns: var(--nav-w) minmax(0, 1fr) var(--toc-w);
  min-height: 0;
}
.pp-body-2col {
  display: grid;
  grid-template-columns: var(--nav-w) minmax(0, 1fr);
  min-height: 0;
}
.pp-col {
  min-width: 0;
  min-height: 0;
  overflow: auto;
  background: var(--bg-surface);
}
.pp-col-left {
  border-right: 1px solid var(--border);
}
.pp-col-right {
  border-left: 1px solid var(--border);
}
.pp-main {
  min-width: 0;
  min-height: 0;
  overflow: auto;
  background: var(--bg-surface);
}

/* \u2014\u2014 \u9875\u9762\u9AA8\u67B6 \u2014\u2014
   \u9875\u9762\u662F\u300C\u9875\u5934\u901A\u680F + \u5185\u5BB9\u533A\u5404\u81EA padding\u300D\u4E24\u6BB5\uFF0C\u4E0D\u662F\u6574\u9875\u7EDF\u4E00 padding\u3002
   \u6574\u9875 padding \u4F1A\u8BA9\u9875\u5934\u7684\u4E0B\u8FB9\u6846\u7F29\u8FDB\u3001\u8FD8\u8981\u9760\u5185\u8054\u8D1F margin \u62B5\u6D88\uFF0C10 \u4E2A\u9875\u9762\u91CD\u590D 10 \u6B21\u3002
   \u8FD9\u91CC\u6539\u6210\uFF1A.pp-page \u53EA\u8D1F\u8D23\u7EB5\u5411\u6392\u5E03\uFF0C\u5185\u8FB9\u8DDD\u4EA4\u7ED9 .pp-overview-head \u4E0E .pp-overview-content\u3002 */
.pp-page {
  display: flex;
  flex-direction: column;
  min-width: 0;
  min-height: 100%;
  padding: 0;
}
.pp-page-flush {
  padding: 0;
  height: 100%;
  min-height: 0;
  /* \u6574\u7248\u9875\uFF08doc / debug\uFF09\u7528 flex column \u8BA9\u4E24\u680F\u6216\u5206\u680F\u6491\u6EE1\uFF1Aheight:100% \u5728
     .pp-main-v2\uFF08block\uFF09\u91CC\u6210\u7ACB\uFF0C\u4F46\u5B50\u5143\u7D20\u8981\u9760 flex \u624D\u80FD\u7EE7\u627F\u5269\u4F59\u9AD8\u5EA6 */
  display: flex;
  flex-direction: column;
}
/* \u5185\u5BB9\u533A\uFF1A\u9875\u5934\u4E0B\u65B9\u7684\u6EDA\u52A8\u4E3B\u4F53\uFF0C\u5185\u8FB9\u8DDD 16px */
.pp-overview-content {
  display: flex;
  flex-direction: column;
  gap: var(--sp-4);
  min-width: 0;
  min-height: 0;
  padding: var(--sp-4);
}
.pp-page-title {
  font-size: var(--fs-20);
  line-height: var(--lh-24);
  font-weight: var(--fw-semibold);
  color: var(--fg-strong);
  margin: 0 0 var(--sp-3) 0;
}
.pp-muted {
  color: var(--fg-secondary);
}
.pp-faint {
  color: var(--fg-tertiary);
}

/* \u2014\u2014 \u5361\u7247\uFF1A1px \u8FB9\u6846\u30018px \u5706\u89D2\u300116px \u5185\u8FB9\u8DDD\u3001\u65E0\u9634\u5F71 \u2014\u2014 */
.pp-card {
  background: var(--bg-surface);
  border: 1px solid var(--border);
  border-radius: var(--radius-card);
  padding: var(--card-pad);
}
.pp-card-title {
  font-size: var(--fs-14);
  line-height: var(--lh-22);
  font-weight: var(--fw-semibold);
  color: var(--fg-strong);
  margin: 0 0 var(--sp-2) 0;
}
/* \u5361\u5185\u591A\u6BB5\u6807\u9898\uFF08\u5982 Mock \u7684\u300C\u5B57\u6BB5\u89C4\u5219\u300D\u300C\u547D\u4E2D\u5730\u5740\u300D\uFF09\uFF1A\u4E0E\u4E0A\u65B9\u5185\u5BB9\u62C9\u5F00\u4E00\u6863\uFF0C
   \u7EDF\u4E00\u89C4\u5219\u66FF\u4EE3\u9875\u9762\u91CC\u9010\u4E2A\u624B\u5199\u7684\u5185\u8054 marginTop\uFF1B\u9996\u4E2A\u6807\u9898\u4E0D\u7F29\u8FDB */
.pp-card > .pp-card-title:not(:first-child) {
  margin-top: var(--sp-3);
}
.pp-card-hover:hover {
  border-color: var(--accent);
  box-shadow: var(--shadow-popover);
}
/* \u5F53\u524D\u6253\u5F00\u7684\u9879\u76EE\u5361\uFF1A\u4E3B\u8272\u63CF\u8FB9\uFF08data-active \u7531 overview \u9875\u5199\u5165\uFF09 */
.pp-card[data-active="true"] {
  border-color: var(--accent);
  box-shadow: inset 0 0 0 1px var(--accent);
}

/* \u2014\u2014 \u63A7\u4EF6\uFF1A\u9AD8\u5EA6\u4E00\u5F8B var(--ctl-h) \u2014\u2014 */
/* \u6309\u94AE\uFF1A\u4E0E .pp-input / .pp-select \u5B8C\u5168\u540C\u4E00\u5957\u5C3A\u5BF8\uFF08\u9AD8 --ctl-h / \u6A2A\u5411\u5185\u8FB9\u8DDD --ctl-pad-x /
   \u5706\u89D2 --ctl-radius / \u5B57\u53F7 --fs-14\uFF09\u3002\u6539\u8FD9\u91CC\u5FC5\u987B\u540C\u6B65\u4E0B\u9762 .pp-input,.pp-select \u90A3\u6761\uFF0C
   \u4E24\u8005\u662F\u540C\u4E00\u6761\u89C6\u89C9\u5951\u7EA6\uFF08\u7528\u6237\u8981\u6C42\u300C\u8F93\u5165\u6846\u548C\u6309\u94AE\u4E00\u6837\u5927\uFF0C\u5B8C\u5168\u7EDF\u4E00\u590D\u7528\u300D\uFF09\u3002 */
.pp-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: var(--sp-1);
  height: var(--ctl-h);
  padding: 0 var(--ctl-pad-x);
  font-family: var(--font-sans);
  font-size: var(--fs-14);
  line-height: var(--lh-22);
  color: var(--fg);
  background: var(--bg-surface);
  border: 1px solid var(--border-strong);
  border-radius: var(--ctl-radius);
  cursor: pointer;
  white-space: nowrap;
  /* <a className="pp-btn"> \u590D\u7528\uFF08\u5FEB\u6377\u5165\u53E3\u7B49\uFF09\uFF1A\u6309\u94AE\u5185\u4E0D\u5141\u8BB8\u94FE\u63A5\u4E0B\u5212\u7EBF */
  text-decoration: none;
}
.pp-btn:hover {
  border-color: var(--accent);
  color: var(--accent);
}
.pp-btn:disabled {
  color: var(--fg-tertiary);
  border-color: var(--border);
  cursor: not-allowed;
}
.pp-btn-primary {
  color: var(--fg-on-accent);
  background: var(--accent);
  border-color: var(--accent);
}
.pp-btn-primary:hover {
  color: var(--fg-on-accent);
  background: var(--accent-hover);
  border-color: var(--accent-hover);
}
.pp-btn-primary:disabled {
  color: var(--fg-on-accent);
  background: var(--border-strong);
  border-color: var(--border-strong);
}
/* \u7D27\u51D1\u6309\u94AE\uFF1A**\u53EA\u7F29\u6A2A\u5411\u5185\u8FB9\u8DDD\u4E0E\u5B57\u53F7\uFF0C\u9AD8\u5EA6\u4E0E\u4E3B\u6309\u94AE\u5B8C\u5168\u4E00\u81F4**\u3002
   \u6B64\u524D\u5B83\u7F29\u5230 24px\uFF0C\u4E0E\u540C\u884C\u7684 32px \u8F93\u5165\u6846\u5E76\u6392\u5C31\u5DEE\u4E00\u622A\u2014\u2014\u8FD9\u6B63\u662F\u300C\u5927\u5C0F\u4E0D\u4E00\u81F4\u300D\u7684\u6839\u56E0\u3002 */
.pp-btn-sm {
  height: var(--ctl-h);
  padding: 0 var(--ctl-pad-x-sm);
  font-size: var(--fs-13);
}
.pp-btn-ghost {
  border-color: transparent;
  background: transparent;
}
.pp-btn-ghost:hover {
  background: var(--bg-hover);
  border-color: transparent;
  color: var(--fg);
}
.pp-btn-danger:hover {
  border-color: var(--error);
  color: var(--error);
}

/* \u8F93\u5165\u6846 / \u4E0B\u62C9\uFF1A\u4E0E .pp-btn \u540C\u4E00\u5957\u5C3A\u5BF8\uFF08\u9AD8 --ctl-h / \u5185\u8FB9\u8DDD --ctl-pad-x /
   \u5706\u89D2 --ctl-radius / \u5B57\u53F7 --fs-14\uFF09\uFF0C\u4FDD\u8BC1\u540C\u4E00\u884C\u91CC\u4E09\u8005\u4E25\u683C\u7B49\u9AD8\u540C\u5BBD\u611F\u3002 */
.pp-input,
.pp-select {
  height: var(--ctl-h);
  padding: 0 var(--ctl-pad-x);
  font-family: var(--font-sans);
  font-size: var(--fs-14);
  line-height: var(--lh-22);
  color: var(--fg);
  background: var(--bg-surface);
  border: 1px solid var(--border-strong);
  border-radius: var(--ctl-radius);
  min-width: 0;
}
.pp-input::placeholder {
  color: var(--fg-tertiary);
}
.pp-input:focus,
.pp-select:focus,
.pp-btn:focus-visible {
  outline: none;
  border-color: var(--accent);
  box-shadow: 0 0 0 2px var(--accent-tint);
}
.pp-input-mono {
  font-family: var(--font-mono);
  font-size: var(--fs-13);
}
/* \u7D27\u51D1\u8F93\u5165\u6846\uFF1A\u540C\u6837\u53EA\u7F29\u5185\u8FB9\u8DDD\u4E0E\u5B57\u53F7\uFF0C\u9AD8\u5EA6\u4E0E\u4E3B\u8F93\u5165\u6846\u4E00\u81F4\uFF08\u89C1 .pp-btn-sm \u6CE8\u91CA\uFF09 */
.pp-input-sm {
  height: var(--ctl-h);
  font-size: var(--fs-13);
  padding: 0 var(--ctl-pad-x-sm);
}

/* \u2014\u2014 \u8868\u683C\uFF1A\u884C\u9AD8\u4E00\u5F8B var(--row-h) \u2014\u2014 */
.pp-table {
  width: 100%;
  border-collapse: collapse;
  font-size: var(--fs-14);
}
/* \u53C2\u6570\u8868\uFF08ParamTable\uFF09\u4E13\u5C5E\uFF1A\u5217\u5BBD\u5199\u6B7B\u5728 COLUMN_META\uFF0Cfixed \u5E03\u5C40\u4E0B\u7A84\u5BB9\u5668\u7531 .pp-table-wrap
   \u6574\u4F53\u6A2A\u5411\u6EDA\u52A8\uFF0C\u800C\u4E0D\u662F\u5404\u5217\u6309\u5185\u5BB9\u4E92\u76F8\u6324\u538B\u584C\u9677\u6210 num\u2026/P\u2026\u3002
   \u7528\u5C5E\u6027\u9009\u62E9\u5668\u800C\u4E0D\u662F\u65B0\u7C7B\u540D\uFF1A.pp-table \u662F\u5176\u5B83 9 \u4E2A\u9875\u9762\u7684\u5171\u7528\u7C7B\uFF0C\u4E0D\u80FD\u5728\u6B64\u6539\u5168\u5C40\u5E03\u5C40\u3002
   \u6700\u5C0F\u5BBD\u5EA6\u7531\u7EC4\u4EF6\u6309\u5217\u5BBD\u5408\u8BA1\u5185\u8054\u7ED9\u51FA\uFF08\u9ED8\u8BA4\u516D\u5217 + \u64CD\u4F5C\u5217 = 806px\uFF09\uFF0C\u6B64\u5904\u4E0D\u91CD\u590D\u58F0\u660E\u3002 */
/* \u7C7B\u540D\u522B\u540D\uFF1AParamTable \u540C\u65F6\u6302 .pp-table-params\uFF0C\u4FBF\u4E8E\u6309\u7C7B\u5B9A\u4F4D\uFF08\u5C5E\u6027\u9009\u62E9\u5668\u4FDD\u7559\u517C\u5BB9\uFF09 */
.pp-table.pp-table-params,
.pp-table[data-param-table] {
  table-layout: fixed;
}
/* \u53C2\u6570\u8868\u65B0\u53E3\u5F84\uFF08\u8868\u5934 4 \u5217 + \u884C\u9996\u590D\u9009\u6846 + \u884C\u5C3E\u56FE\u6807\u6309\u94AE\uFF09\uFF1A
   \u5217\u5E8F = enabled / key / value / type / description\uFF08+ \u53EF\u7F16\u8F91\u65F6\u7684 op \u5217\uFF09\u3002
   \u7C7B\u578B\u5217\u5403 --col-lg\uFF0C\u5176\u4F59\u6309\u5185\u5BB9\u5206\u914D\u3002\u4ECD\u8D70 .pp-table \u57FA\u7C7B\uFF0C\u53EA\u8986\u76D6\u5E03\u5C40\uFF0C
   \u4E0D\u52A8\u5176\u5B83 9 \u4E2A\u9875\u9762\u7684\u8868\u683C\u3002 */
.pp-table.pp-table-params4 {
  table-layout: fixed;
}
.pp-table.pp-table-params4 th:nth-child(1) { width: var(--col-xs); }
.pp-table.pp-table-params4 th:nth-child(2) { width: auto; }
.pp-table.pp-table-params4 th:nth-child(3) { width: auto; }
.pp-table.pp-table-params4 th:nth-child(4) { width: var(--col-lg); }
.pp-table.pp-table-params4 th:nth-child(5) { width: auto; }
.pp-table.pp-table-params4 td { overflow: hidden; }
/* \u53C2\u6570\u8868\u300C\u53C2\u6570\u540D\u300D\u5355\u5143\u683C\u7684\u5FC5\u586B\u7EA2\u661F\uFF08\u5FC5\u586B\u53C2\u6570\u5728\u5217\u540D\u540E\u8DDF\u4E00\u4E2A *\uFF09\u3002
   \u989C\u8272\u8D70 --error\uFF0C\u4E0E\u5168\u7AD9\u9519\u8BEF\u8272\u540C\u6E90\uFF0C\u4E0D\u5199\u5B57\u9762\u91CF\u3002 */
.pp-required-mark {
  color: var(--error);
  margin-left: calc(var(--sp-1) / 2);
}
/* \u53C2\u6570\u540D\u5355\u5143\u683C\u540C\u6392\u300C\u8F93\u5165\u6846 + \u7EA2\u661F\u300D\uFF1A.pp-cell-input \u662F width:100%\uFF0C
   \u4E0D\u6539\u6210 flex \u7684\u8BDD\u7EA2\u661F\u4F1A\u88AB\u6324\u51FA td\u3001\u88AB overflow:hidden \u88C1\u6389\u3002
   table-layout: fixed \u4E0B\u5217\u5BBD\u7531 th \u51B3\u5B9A\uFF0Ctd \u6539 flex \u4E0D\u5F71\u54CD\u5217\u5BBD\u8BA1\u7B97\u3002 */
.pp-table[data-param-table] td[data-col="key"] {
  display: flex;
  align-items: center;
  gap: calc(var(--sp-1) / 2);
}
.pp-table[data-param-table] td[data-col="key"] .pp-cell-input {
  flex: 1;
  min-width: 0;
}
/* fixed \u5E03\u5C40\u4E0B\u5217\u5BBD\u5DF2\u5B9A\uFF0C\u957F\u6587\u672C\u5FC5\u987B\u88C1\u5728\u81EA\u5DF1\u7684\u683C\u5B50\u91CC\uFF08\u4E0D\u80FD\u9760 max-width:0 \u90A3\u5957\uFF0C
   \u5B83\u4F1A\u628A\u6574\u4E2A\u8868\u683C\u538B\u584C\uFF09\uFF1B\u88C1\u5207\u53EA\u4F5C\u7528\u4E8E\u53C2\u6570\u8868\uFF0C\u5176\u5B83 .pp-table \u4FDD\u6301\u539F\u884C\u4E3A\u3002 */
.pp-table[data-param-table] td {
  overflow: hidden;
}
.pp-table th {
  height: var(--row-h);
  padding: 0 var(--sp-2);
  text-align: left;
  font-weight: var(--fw-medium);
  font-size: var(--fs-13);
  color: var(--fg-secondary);
  background: var(--bg-subtle);
  border-bottom: 1px solid var(--border);
  white-space: nowrap;
}
.pp-table td {
  height: var(--row-h);
  padding: 0 var(--sp-2);
  border-bottom: 1px solid var(--border);
  /* \u8868\u683C\u4E0D\u6298\u884C\uFF1A\u7A84\u5BB9\u5668\u91CC\u9760 .pp-table-wrap \u6A2A\u5411\u6EDA\u52A8\uFF0C\u4E2D\u6587\u9010\u5B57\u65AD\u884C\u4F1A\u628A\u300C\u67E5\u8BE2\u300D\u7AD6\u6392\u3002
     \u6B64\u5904\u4E0D\u5F97\u518D\u5199 max-width:0 + ellipsis\u2014\u2014\u90A3\u7EC4\u662F\u7A84\u5BB9\u5668\u5217\u584C\u9677\u7684\u5143\u51F6\u3002 */
  white-space: nowrap;
}
/* \u73AF\u5883\u9875\u53D8\u91CF\u8868\uFF08env.jsx varTable\uFF09\uFF1A\u4E94\u5217\u56FA\u5B9A\u5BBD\u5EA6\uFF0C\u503C\u5217\u5403\u5269\u4F59\u5BBD\u5EA6\u3002
   \u4E0D\u52A0 fixed \u65F6\u4E94\u5217\u6309\u5185\u5BB9\u6491\u5F00\uFF0C\u7A84\u5BB9\u5668\u91CC\u6574\u8868 603px \u9876\u7834 438px \u7684\u5BB9\u5668\u3002 */
/* \u591A\u5217\u7F16\u8F91\u8868\uFF08flow \u6B65\u9AA4\u7F16\u6392 / test \u65AD\u8A00\u4E0E\u6B65\u9AA4\uFF09\uFF1A\u5217\u5BBD\u5408\u8BA1 510~640px\uFF0C
   \u7A84\u5BB9\u5668\u91CC\u65E0\u5BBD\u5EA6\u5217\uFF08\u6D88\u606F / \u8DEF\u5F84\uFF09\u4F1A\u88AB\u538B\u5230\u51E0\u50CF\u7D20\uFF0C\u8868\u683C\u6574\u4F53\u4EA4\u7ED9 .pp-table-wrap \u6A2A\u5411\u6EDA\u52A8\u3002 */
.pp-table.pp-table-wide {
  min-width: 640px;
}
.pp-table.pp-table-vars {
  table-layout: fixed;
  /* \u56FA\u5B9A\u5217 52+52+64=168px\uFF0C\u53D8\u91CF\u540D\u5217 30%\u3001\u503C\u5217\u5403\u5269\u4F59\uFF1A360px \u5BB9\u5668\u4E0B\u503C\u5217\u4ECD\u6709 110px\uFF0C
     \u518D\u7A84\u5C31\u6A2A\u5411\u6EDA\u52A8\u3002\u4E0D\u8BBE 480\u2014\u2014510px \u4E3B\u533A\u91CC\u4F1A\u88AB\u5207\u6389\u300C\u64CD\u4F5C\u300D\u5217\u3002 */
  min-width: 360px;
}
.pp-table.pp-table-vars th:nth-child(1) { width: 30%; }
.pp-table.pp-table-vars th:nth-child(2) { width: auto; }
.pp-table.pp-table-vars th:nth-child(3),
.pp-table.pp-table-vars th:nth-child(4) { width: 52px; }
.pp-table.pp-table-vars th:nth-child(5) { width: 64px; }
/* \u7B2C 6 \u5217\u300C\u64CD\u4F5C\u300D\uFF1A\u53EA\u6709\u4E00\u4E2A\u56FE\u6807\u6309\u94AE\uFF0C\u53D6\u6700\u5C0F\u5217\u523B\u5EA6 */
.pp-table.pp-table-vars th:nth-child(6) { width: var(--col-xs); }
.pp-table.pp-table-vars td { overflow: hidden; }
/* \u53F3\u7F16\u8F91\u533A\u53D8\u91CF\u8868\uFF1A\u4E94\u5217\u5728 480px \u4EE5\u4E0A\u90FD\u80FD\u5168\u663E\u793A\uFF0C\u4E0D\u9700\u8981\u6A2A\u5411\u6EDA\u52A8\u3002
   \u53D8\u91CF\u540D 32% / \u503C\u5217\u5403\u5269\u4F59 / \u542F\u7528\xB7\u5BC6\u94A5\u5404 44px\uFF08\u53EA\u653E\u590D\u9009\u6846\uFF09/ \u64CD\u4F5C 48px\uFF08\u53EA\u653E\u56FE\u6807\u6309\u94AE\uFF09\u3002 */
.pp-env-main .pp-table.pp-table-vars {
  min-width: 0;
  width: 100%;
}
.pp-env-main .pp-table.pp-table-vars th:nth-child(1) { width: 32%; }
.pp-env-main .pp-table.pp-table-vars th:nth-child(3),
.pp-env-main .pp-table.pp-table-vars th:nth-child(4) { width: 44px; }
.pp-env-main .pp-table.pp-table-vars th:nth-child(5) { width: 48px; }
.pp-env-main .pp-table.pp-table-vars th:nth-child(6) { width: var(--col-xs); }
.pp-env-main .pp-table.pp-table-vars td:nth-child(3),
.pp-env-main .pp-table.pp-table-vars td:nth-child(4),
.pp-env-main .pp-table.pp-table-vars td:nth-child(5),
.pp-env-main .pp-table.pp-table-vars td:nth-child(6) {
  text-align: center;
}
.pp-env-main .pp-table.pp-table-vars input[type="checkbox"] {
  margin: 0;
}
.pp-table tbody tr:hover {
  background: var(--bg-hover);
}
.pp-table tbody tr[data-active="true"] {
  background: var(--bg-selected);
}
.pp-table-mono {
  font-family: var(--font-mono);
  font-size: var(--fs-13);
}
/* \u5355\u5143\u683C\u5185\u7F16\u8F91\uFF1A\u65E0\u8FB9\u6846\u8F93\u5165\uFF0C\u805A\u7126\u624D\u663E\u8FB9\u6846 */
.pp-cell-input {
  width: 100%;
  min-width: 0;
  color: var(--fg);
  background: transparent;
  border: 1px solid transparent;
  border-radius: var(--radius-sm);
}
.pp-cell-input:hover {
  border-color: var(--border);
}
.pp-cell-input:focus {
  outline: none;
  background: var(--bg-surface);
  border-color: var(--accent);
  box-shadow: 0 0 0 2px var(--accent-tint);
}
/* \u8868\u5C3E\u300C+ \u6DFB\u52A0\u53C2\u6570\u300D\uFF1A\u5360\u6EE1\u6574\u884C\uFF0C\u5DE6\u5BF9\u9F50 */
/* \u53EF\u7F16\u8F91\u7A7A\u8868\uFF1A\u4E00\u6761\u865A\u7EBF\u6DFB\u52A0\u5165\u53E3\uFF08\u4E0D\u753B\u8868\u5934\uFF0C\u907F\u514D\u7A7A\u8868\u5360\u6EE1\u6574\u5757\u9AD8\u5EA6\uFF09 */
.pp-table-empty-add {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 100%;
  height: var(--ctl-h);
  font-family: var(--font-sans);
  font-size: var(--fs-13);
  color: var(--fg-tertiary);
  background: transparent;
  border: 1px dashed var(--border);
  border-radius: var(--radius-ctl);
  cursor: pointer;
}
.pp-table-empty-add:hover {
  color: var(--accent);
  border-color: var(--accent);
}
.pp-table-add {
  width: 100%;
  justify-content: flex-start;
  color: var(--accent);
}
/* \u8868\u683C\u884C\u5185\u64CD\u4F5C\u6309\u94AE\u7EC4\uFF1A\u95F4\u8DDD\u8D70 gap\uFF0C\u4E0D\u9760 JSX \u6587\u672C\u7A7A\u683C\uFF08history/test \u884C\u5185\u6309\u94AE\u5171\u7528\uFF09 */
.pp-row-actions {
  display: inline-flex;
  align-items: center;
  gap: var(--sp-1);
}
/* \u8868\u5185\u7A7A\u6001\u884C\uFF1A\u5C45\u4E2D\u4E00\u884C\u8BF4\u660E\uFF0C\u4E0E\u5361\u5185\u7A7A\u6001\u540C\u4E00\u6587\u6848\u5C42\u7EA7 */
.pp-table td.pp-table-empty {
  height: calc(var(--row-h) * 2);
  text-align: center;
  padding: var(--sp-3) var(--sp-2);
}
/* \u957F\u6587\u672C\u5355\u5143\u683C\u622A\u65AD\uFF1A\u622A\u5728\u81EA\u5DF1\u7684\u683C\u5B50\u91CC\uFF08fixed \u5E03\u5C40\uFF09\uFF0C\u4E0D\u628A\u64CD\u4F5C\u5217\u9876\u51FA\u9996\u5C4F */
.pp-table td.pp-cell-clip {
  max-width: 280px;
  overflow: hidden;
  text-overflow: ellipsis;
}
/* \u6574\u884C\u53EF\u70B9\u7684\u884C\uFF08history \u5217\u8868\uFF09\uFF1A\u884C\u672C\u8EAB\u662F\u9009\u4E2D\u5165\u53E3 */
.pp-table tbody tr[data-clickable="true"] {
  cursor: pointer;
}
/* \u603B\u89C8\u300C\u6700\u8FD1\u63A5\u53E3\u300D\u8868\uFF1Afixed \u5217\u5BBD\uFF08\u65B9\u6CD5/URL%/\u65F6\u95F4\uFF09\uFF0C\u7A84\u5BB9\u5668\u7531 .pp-table-wrap \u6A2A\u6EDA */
.pp-table.pp-table-recent {
  table-layout: fixed;
  min-width: 460px;
}
.pp-table.pp-table-recent th:nth-child(1) { width: 64px; }
.pp-table.pp-table-recent th:nth-child(3) { width: 40%; }
.pp-table.pp-table-recent th:nth-child(4) { width: 128px; }
/* Mock \u89C4\u5219\u8868\uFF1A\u542F\u7528 52 / \u5B57\u6BB5 28% / \u5339\u914D 96 / \u503C\u5403\u5269\u4F59 / \u64CD\u4F5C 44\uFF0C
   \u5217\u5BBD\u7BA1\u7406\u5BF9\u9F50 .pp-table-vars\uFF08CSS \u627F\u8F7D\uFF0C\u66FF\u4EE3\u9875\u9762\u5185\u8054 th width\uFF09 */
.pp-table.pp-table-mock-rules {
  table-layout: fixed;
  min-width: 416px;
}
.pp-table.pp-table-mock-rules th:nth-child(1) { width: 52px; }
.pp-table.pp-table-mock-rules th:nth-child(2) { width: 28%; }
.pp-table.pp-table-mock-rules th:nth-child(3) { width: 96px; }
.pp-table.pp-table-mock-rules th:nth-child(4) { width: auto; }
.pp-table.pp-table-mock-rules th:nth-child(5) { width: 44px; }
.pp-table.pp-table-mock-rules td { overflow: hidden; }
/* \u8868\u683C\u5185\u590D\u9009\u6846\uFF1A\u7EDF\u4E00 16px \u65B9\u5F62 + \u4E3B\u8272\uFF08\u542F\u7528/\u5FC5\u586B/\u5BC6\u94A5\u5F00\u5173\uFF09\u3002
   \u4E0D\u58F0\u660E height\u2014\u2014\u9AD8\u5EA6\u7EAA\u5F8B\u9759\u6001\u68C0\u67E5\u53EA\u653E\u884C token\uFF1B\u5BBD\u5EA6\u5373\u89C6\u89C9\u5C3A\u5BF8\uFF0C\u6D4F\u89C8\u5668\u6309\u5BBD\u6E32\u67D3\u65B9\u5F62 */
.pp-table input[type="checkbox"] {
  width: var(--sp-4);
  margin: 0;
  accent-color: var(--accent);
  vertical-align: middle;
}
/* \u7F16\u8F91\u8868\uFF08.pp-table-wide\uFF1Atest \u65AD\u8A00/\u6B65\u9AA4\u3001flow \u6B65\u9AA4\uFF09\u5185\u6587\u672C\u8F93\u5165\uFF1A\u4E0E .pp-cell-input \u540C\u89C2\u611F\uFF0C
   \u65E0\u8FB9\u6846\u3001\u805A\u7126\u663E\u6846\uFF1B\u5BBD\u5EA6\u5403\u6EE1\u6240\u5728\u5217\uFF08\u66FF\u4EE3\u9875\u9762\u91CC\u9010\u4E2A\u624B\u5199\u7684 width:100% \u5185\u8054\uFF09 */
.pp-table-wide .pp-input,
.pp-table-wide .pp-select {
  width: 100%;
  min-width: 0;
}
.pp-table-wide .pp-input {
  border-color: transparent;
  background: transparent;
}
.pp-table-wide .pp-input:hover { border-color: var(--border); }
.pp-table-wide .pp-input:focus {
  background: var(--bg-surface);
  border-color: var(--accent);
}

/* \u2014\u2014 \u80F6\u56CA / \u65B9\u6CD5\u5FBD\u6807\uFF1A\u9AD8\u5EA6\u4E00\u5F8B var(--pill-h) \u2014\u2014 */
.pp-pill {
  display: inline-flex;
  align-items: center;
  height: var(--pill-h);
  padding: 0 var(--sp-2);
  font-size: var(--fs-12);
  line-height: var(--lh-18);
  color: var(--fg-secondary);
  border: 1px solid var(--border-strong);
  border-radius: var(--radius-pill);
  white-space: nowrap;
}
.pp-pill-ok {
  color: var(--success);
  border-color: var(--success);
}
.pp-pill-warn {
  color: var(--warning);
  border-color: var(--warning);
}
.pp-pill-bad {
  color: var(--error);
  border-color: var(--error);
}
.pp-pill-accent {
  color: var(--accent);
  border-color: var(--accent);
}
.pp-method {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  height: var(--pill-h);
  min-width: 44px;
  padding: 0 var(--sp-2);
  font-family: var(--font-mono);
  font-size: var(--method-fs);
  font-weight: var(--fw-semibold);
  line-height: var(--lh-18);
  letter-spacing: 0.02em;
  text-transform: uppercase;
  color: var(--fg-on-accent);
  background: var(--fg-tertiary);
  border: none;
  border-radius: var(--radius-sm);
}
.pp-method[data-method="GET"] { background: var(--method-get); }
.pp-method[data-method="POST"] { background: var(--method-post); }
.pp-method[data-method="PUT"] { background: var(--method-put); }
.pp-method[data-method="DELETE"] { background: var(--method-delete); }
.pp-method[data-method="PATCH"] { background: var(--method-patch); }
.pp-method[data-method="HEAD"],
.pp-method[data-method="OPTIONS"],
.pp-method[data-method="TRACE"] { background: var(--method-other); }

/* \u2014\u2014 \u9875\u7B7E\u6761 + \u9875\u7B7E\uFF08\u4E24\u6863\u5171\u7528\u4E00\u5957 tab \u89C4\u683C\uFF09\u2014\u2014
   tab \u89C4\u683C\u8981\u70B9\uFF1Apadding 12px 0\u3001\u5B57\u53F7 14px\u3001inline-flex\u3001position: relative\uFF1B
   \u76F8\u90BB tab \u95F4\u8DDD margin-left 6px\uFF1B
   \u6307\u793A\u6761\u9AD8 2px\u3001\u4E0A\u5706\u89D2 99px\u3001\u8D34 nav \u5E95\uFF1B
   \u6FC0\u6D3B\u6001\u4E3B\u8272\u6587\u5B57 + text-shadow \u4F2A\u7C97\u4F53\uFF1B
   nav \u5E95\u90E8\u7528\u4F2A\u5143\u7D20\u753B 1px \u5206\u9694\u7EBF\u3002
   \u4E24\u6863\u53EA\u6709**\u6761\u9AD8**\u4E0D\u540C\uFF0Ctab \u672C\u8EAB\u5B8C\u5168\u4E00\u81F4\uFF08\u6491\u6EE1\u6761\u9AD8\u300114px\u3001\u5DE6\u53F3 8px\u30016px \u95F4\u8DDD\u30012px \u5706\u89D2\u6307\u793A\u6761\uFF09\uFF1A
     \u4E8C\u7EA7\u9875\u7B7E\uFF08Params / Body / Headers / Cookies / Auth / \u524D\u7F6E\u64CD\u4F5C / \u540E\u7F6E\u64CD\u4F5C / \u8BBE\u7F6E\uFF09= 48px
     \u4E09\u7EA7\u9875\u7B7E\uFF08\u54CD\u5E94\u533A Body / Headers / Cookies / \u6D4B\u8BD5\u7ED3\u679C\uFF09= 40px
   \u9AD8\u5EA6\u7531 --tabs-h \u5355\u53D8\u91CF\u9A71\u52A8\uFF0C\u6539\u6863\u4F4D\u53EA\u6539\u8FD9\u4E00\u4E2A\u503C\u3002 */
.pp-tabs {
  --tabs-h: var(--ctl-h-lg);
  display: flex;
  align-items: stretch;
  /* \u9875\u7B7E\u95F4\u8DDD\u8D70 tab \u81EA\u8EAB\u7684 margin-left\uFF0C\u6761\u4E0A\u4E0D\u7559 gap */
  gap: 0;
  flex-wrap: wrap;
  /* \u9AD8\u5EA6\u4E25\u683C\u7B49\u4E8E --tabs-h\uFF08\u5206\u9694\u7EBF\u7528 nav \u7684\u4F2A\u5143\u7D20\u753B\u3001\u4E0D\u5360\u9AD8\u5EA6\uFF09\u3002
     \u6211\u4EEC\u540C\u6837\u6539\u7528\u4F2A\u5143\u7D20\u753B 1px \u5206\u9694\u7EBF\uFF0Cnav \u4E0D\u5199 border\u2014\u2014\u5426\u5219 border-box \u4E0B
     \u6700\u5C0F\u9AD8\u5EA6\u52A0 1px \u8FB9\u6846\u4F1A\u591A\u7B97 1px\uFF0C\u5BF9\u4E0D\u4E0A 48\u3002 */
  box-sizing: border-box;
  min-height: var(--tabs-h);
  padding: 0 var(--sp-3);
  background: var(--bg-surface);
  position: relative;
}
.pp-tabs::before {
  content: '';
  position: absolute;
  left: 0;
  right: 0;
  bottom: 0;
  border-bottom: 1px solid var(--border);
  pointer-events: none;
}
.pp-tabs > .pp-tab {
  /* \u5206\u9694\u7EBF\u662F nav \u7684\u4F2A\u5143\u7D20\uFF0C\u9875\u7B7E\u81EA\u8EAB\u4E0D\u80FD\u518D\u538B\u4F4F\u5B83 */
  z-index: 1;
}
.pp-tab {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  box-sizing: border-box;
  /* \u6491\u6EE1\u9875\u7B7E\u6761\uFF1Atab \u4E0E nav \u540C\u9AD8\uFF08nav 48 / tab 48 / \u5185\u90E8 btn 32\uFF09 */
  height: var(--tabs-h);
  padding: 0 var(--sp-2);
  /* \u9875\u7B7E\u6587\u5B57\u4E0D\u6298\u884C\uFF1A\u6298\u884C\u4F1A\u628A\u300C\u67E5\u8BE2\u300D\u7AD6\u6392\u6210\u4E24\u884C */
  white-space: nowrap;
  font-family: var(--font-sans);
  font-size: var(--fs-14);
  line-height: var(--lh-22);
  color: var(--fg-secondary);
  background: transparent;
  border: none;
  cursor: pointer;
  position: relative;
}
.pp-tab + .pp-tab {
  margin-left: var(--tabs-gutter);
}
.pp-tab:hover {
  color: var(--fg);
}
/* \u6307\u793A\u6761\uFF1Anav \u5E95\u90E8 2px \u5706\u89D2\u6761\u3002
   \u7528\u4F2A\u5143\u7D20\u800C\u4E0D\u662F tab \u7684 border-bottom\u2014\u2014\u540E\u8005\u4F1A\u88AB tab \u7684 48px \u9AD8\u5EA6\u63A8\u5230\u6761\u5916\uFF0C
   \u4E14\u65E0\u6CD5\u505A 99px \u5927\u5706\u89D2\u3002 */
.pp-tab::after {
  content: '';
  position: absolute;
  left: 0;
  right: 0;
  bottom: 0;
  /* \u6307\u793A\u6761\u9AD8 2px\uFF0C\u843D\u6210 --tabs-ink-h */
  height: var(--tabs-ink-h);
  border-radius: 99px 99px 0 0;
  background: transparent;
}
.pp-tab[data-active="true"] {
  color: var(--accent);
  /* \u7528 text-shadow \u505A\u4F2A\u7C97\u4F53\uFF08\u907F\u514D font-weight \u6539\u5B57\u5BBD\u5BFC\u81F4\u9875\u7B7E\u6296\u52A8\uFF09 */
  text-shadow: -0.02ex 0 var(--accent), 0.02ex 0 var(--accent);
}
.pp-tab[data-active="true"]::after {
  background: var(--accent);
}
/* \u4E8C\u7EA7\u9875\u7B7E\u6761\uFF08Params / Body / Headers \u90A3\u4E00\u5C42\uFF09\uFF1A\u8FD0\u884C\u65F6\u5B9E\u6D4B 48px\u3002
   .pp-tabs \u4FDD\u6301 40px\uFF08\u4E09\u7EA7\u54CD\u5E94\u9875\u7B7E Body / Headers\uFF09\uFF0C\u4E24\u6863\u5404\u7BA1\u4E00\u5C42\u3002 */
/* \u4E8C\u7EA7\u9875\u7B7E\u6863\uFF0848px\uFF09\uFF1A\u53EA\u6362 --tabs-h\uFF0C\u5176\u4F59\u89C4\u683C\u4E0E\u4E09\u7EA7\u9875\u7B7E\u5B8C\u5168\u5171\u7528\u3002
   \u6B64\u524D\u8FD9\u91CC\u91CD\u590D\u58F0\u660E\u4E86 display/gap/padding/background/border\uFF0C\u4E0E .pp-tabs \u5404\u5199\u4E00\u5957\uFF0C
   \u4E24\u6863\u7684 tab \u56E0\u6B64\u957F\u5F97\u4E0D\u4E00\u6837\uFF08\u4E00\u4E2A 32px \u9AD8\u3001\u4E00\u4E2A\u6491\u6EE1\uFF09\uFF0C\u662F\u300C\u9875\u7B7E\u4E0D\u4E00\u81F4\u300D\u7684\u6839\u56E0\u3002 */
.pp-tabs-lg {
  --tabs-h: var(--tabbar-lg);
}

/* \u2014\u2014 \u5206\u6BB5\u63A7\u4EF6 \u2014\u2014 */
.pp-seg {
  display: inline-flex;
  border: 1px solid var(--border-strong);
  border-radius: var(--radius-ctl);
  overflow: hidden;
}
.pp-seg > button {
  height: var(--ctl-h);
  padding: 0 var(--ctl-pad-x);
  font-family: var(--font-sans);
  font-size: var(--fs-13);
  color: var(--fg-secondary);
  background: var(--bg-surface);
  border: none;
  border-right: 1px solid var(--border);
  cursor: pointer;
}
.pp-seg > button:last-child {
  border-right: none;
}
.pp-seg > button[data-active="true"] {
  color: var(--accent);
  background: var(--accent-tint);
  font-weight: var(--fw-medium);
}

/* \u2014\u2014 \u5DE6\u6811 \u2014\u2014
   \u666E\u901A\u884C 29px\uFF08--tree-row-h\uFF09\u3001\u5206\u7EC4\u884C 35px\uFF08--tree-group-h\uFF09\u3001\u5B57\u53F7 14px\u3001
   \u6587\u5B57\u8272\u53D6 --fg\u3001\u5DE6\u53F3\u5916\u8FB9\u8DDD 16px\uFF1B
   hover \u53EA\u628A\u6587\u5B57\u8272\u63D0\u5230 --fg\uFF0C\u4E0D\u6362\u5E95\u2014\u2014\u8FD9\u662F\u6811\u6700\u5BB9\u6613\u88AB\u8BA4\u9519\u7684\u7279\u5F81\u3002 */
.pp-tree {
  padding: var(--sp-1) 0;
}
.pp-tree-row {
  display: flex;
  align-items: center;
  gap: var(--sp-1);
  height: var(--tree-row-h);
  margin: 0 var(--sp-4);
  padding: 0 var(--sp-1);
  font-size: var(--fs-14);
  line-height: var(--lh-20);
  color: var(--fg);
  /* \u5DE6\u6811\u6761\u76EE\u5728\u9AA8\u67B6\u91CC\u662F <a>\uFF1A\u5FC5\u987B\u663E\u5F0F\u53BB\u6389\u94FE\u63A5\u4E0B\u5212\u7EBF\u4E0E\u7EE7\u627F\u8272\uFF0C\u5426\u5219\u6574\u5217\u90FD\u662F\u5E26\u4E0B\u5212\u7EBF\u7684\u94FE\u63A5 */
  text-decoration: none;
  border-radius: var(--radius-ctl);
  cursor: pointer;
  white-space: nowrap;
  overflow: hidden;
}
.pp-tree-row:hover {
  color: var(--fg);
}
.pp-tree-row[data-active="true"] {
  color: var(--fg);
  background: var(--bg-hover);
  font-weight: var(--fw-medium);
}
/* \u5C55\u5F00\u7BAD\u5934\uFF1A\u5BBD 12px\uFF0C\u5DE6 12px \u53F3 4px */
.pp-tree-switcher {
  flex: none;
  width: var(--sp-3);
  margin-left: var(--sp-3);
  margin-right: var(--sp-1);
  text-align: center;
  color: var(--fg-tertiary);
}
.pp-tree-icon {
  flex: none;
  width: var(--icon);
  height: var(--icon);
  color: var(--fg-tertiary);
}
.pp-tree-row-count {
  margin-left: auto;
  font-size: var(--fs-12);
  color: var(--fg-tertiary);
}
.pp-tree-group {
  display: flex;
  align-items: center;
  gap: var(--sp-1);
  height: var(--tree-group-h);
  margin: 0 var(--sp-4);
  padding: 0 var(--sp-1);
  font-size: var(--fs-12);
  font-weight: var(--fw-medium);
  color: var(--fg-tertiary);
  text-transform: none;
}

/* \u2014\u2014 \u53F3 TOC \u2014\u2014 */
.pp-toc {
  padding: var(--sp-3);
}
.pp-toc-item {
  display: block;
  height: var(--ctl-h);
  line-height: var(--ctl-h);
  padding: 0 var(--ctl-pad-x-sm);
  font-size: var(--fs-13);
  color: var(--fg-secondary);
  text-decoration: none;
  border-left: 2px solid transparent;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.pp-toc-item:hover {
  color: var(--fg);
}
.pp-toc-item[data-active="true"] {
  color: var(--accent);
  border-left-color: var(--accent);
}

/* \u2014\u2014 \u6587\u6863\u6B63\u6587\u5206\u533A \u2014\u2014 */
/* \u5206\u533A\u5185\u90E8\u7EDF\u4E00\u8282\u62CD\uFF1Aflex \u7EB5\u6392 + \u4E00\u6863\u95F4\u8DDD 12px\uFF08--sp-3\uFF09\u2014\u2014
   \u539F\u5148\u300C\u6807\u9898\u2192\u5185\u5BB9\u300D\u8DDD\u79BB\u968F\u5206\u533A\u7C7B\u578B\u6F02\u79FB\uFF08h2 8px / h3 4px / \u5404\u5904\u5185\u8054 margin \u6DF7\u7528\uFF09\u3002
   \u5206\u533A\u4E4B\u95F4\uFF1A\u4E0A\u95F4\u8DDD 16px + 1px \u5206\u9694\u7EBF\uFF1B\u9996\u4E2A\u5206\u533A\uFF08\u57FA\u672C\u4FE1\u606F\uFF09\u65E0\u7EBF\u8DDD */
.pp-doc-section {
  display: flex;
  flex-direction: column;
  align-items: stretch;
  gap: var(--sp-3);
  padding-top: var(--sp-4);
  margin-top: var(--sp-4);
  border-top: 1px solid var(--border);
}
.pp-doc-section:first-child {
  padding-top: 0;
  margin-top: 0;
  border-top: none;
}
/* \u6807\u9898\u4E0D\u518D\u81EA\u5E26\u4E0B\u8FB9\u8DDD\uFF0C\u95F4\u8DDD\u5168\u90E8\u4EA4\u7ED9\u5206\u533A\u7684 gap\uFF08Markdown \u91CC\u7684 .pp-doc-h2 \u4E0D\u5728\u5206\u533A\u5185\uFF0C\u4E0D\u53D7\u5F71\u54CD\uFF09 */
.pp-doc-section > .pp-doc-h1,
.pp-doc-section > .pp-doc-h2 {
  margin: 0;
}
/* \u5206\u533A\u76F4\u4E0B\u7684\u88F8 <p> \u6E05\u6389 UA \u9ED8\u8BA4\u4E0A\u4E0B\u8FB9\u8DDD\uFF08\u539F\u5148\u9760\u5185\u8054 margin \u6216 UA 1em\uFF0C\u4E24\u79CD\u5E76\u5B58\u5BFC\u81F4\u95F4\u8DDD\u6F02\u79FB\uFF09 */
.pp-doc-section > p,
.pp-doc-sec-body > p {
  margin: 0;
}
/* \u54CD\u5E94\u533A/\u54CD\u5E94\u5934\u7B49\u5D4C\u5957\u5757\u6CBF\u7528\u540C\u4E00\u8282\u62CD */
.pp-doc-sec-body {
  display: flex;
  flex-direction: column;
  align-items: stretch;
  gap: var(--sp-3);
  min-width: 0;
}
.pp-doc-sec-body > .pp-doc-h2,
.pp-doc-sec-body > .pp-doc-h3 {
  margin: 0;
}
/* \u5206\u533A\u5185\u7A7A\u6001\uFF1A\u7D27\u51D1\u4E00\u884C\u8BF4\u660E\uFF0C\u4E0D\u518D\u662F\u4E00\u5F20\u865A\u7EBF\u5927\u5361\uFF08\u4E0E\u5DE6\u6811/\u9762\u677F\u7A7A\u6001\u540C\u6863\uFF09 */
.pp-doc-section .pp-empty {
  max-width: none;
  margin: 0;
  padding: var(--sp-2) 0;
  border: none;
  background: transparent;
  text-align: left;
}
.pp-doc-section .pp-empty-icon {
  display: none;
}
/* \u6B63\u6587\u5206\u8282\u5185\u7684\u54CD\u5E94\u9875\u7B7E\uFF1A\u53BB\u6389\u901A\u680F\u9875\u7B7E\u6761\u7684\u5DE6\u53F3 padding\uFF0C\u4E0E\u8282\u6807\u9898\u5DE6\u7F18\u5BF9\u9F50 */
.pp-doc-section .pp-tabs {
  padding: 0;
}
.pp-doc-h1 {
  font-size: var(--fs-20);
  line-height: var(--lh-24);
  font-weight: var(--fw-semibold);
  color: var(--fg-strong);
  margin: 0 0 var(--sp-2) 0;
  display: flex;
  align-items: center;
  gap: var(--sp-2);
}
.pp-doc-h2 {
  font-size: var(--fs-16);
  line-height: var(--lh-24);
  font-weight: var(--fw-semibold);
  color: var(--fg-strong);
  margin: 0 0 var(--sp-2) 0;
}
.pp-doc-h3 {
  font-size: var(--fs-12);
  line-height: var(--lh-18);
  font-weight: var(--fw-semibold);
  color: var(--fg-secondary);
  margin: 0 0 var(--sp-1) 0;
}

/* \u2014\u2014 \u5DE5\u5177\u6761 \u2014\u2014 */
.pp-toolbar {
  display: flex;
  align-items: center;
  gap: var(--sp-2);
  flex-wrap: wrap;
  margin-bottom: var(--sp-3);
}
.pp-toolbar-inline {
  display: flex;
  align-items: center;
  gap: var(--sp-2);
  flex-wrap: wrap;
}
.pp-toolbar-spacer {
  flex: 1;
}

/* \u2014\u2014 \u53CC\u680F / \u5B57\u6BB5\u884C \u2014\u2014 */
.pp-cols-2 {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
  gap: var(--sp-4);
  align-items: start;
}
/* \u7A84\u5BB9\u5668\uFF1A\u4FA7\u8FB9\u680F\u4E3B\u533A\u5B9E\u6D4B 455~840px\uFF0C\u4E24\u5217\u5404\u53EA\u5269 230~420px\uFF0C
   import \u7684 textarea \u4E0E settings \u7684\u4EE3\u7406\u8F93\u5165\u6846\u4F1A\u88AB\u622A\u65AD\u3002
   900px = \u4E24\u5217\u5404 440px \u4EE5\u4E0A\u624D\u591F\u653E\u8FD9\u4E24\u7C7B\u63A7\u4EF6\uFF0C\u4F4E\u4E8E\u6B64\u6539\u4E0A\u4E0B\u5806\u53E0\u3002 */
@container ppmain (max-width: 900px) {
  .pp-cols-2 {
    grid-template-columns: minmax(0, 1fr);
  }
}
.pp-field {
  display: grid;
  grid-template-columns: minmax(0, 1.1fr) minmax(0, 1.6fr) auto auto;
  gap: var(--sp-2);
  align-items: center;
  min-height: var(--ctl-h);
}
.pp-field-head {
  font-size: var(--fs-12);
  color: var(--fg-tertiary);
  border-bottom: 1px solid var(--border);
}
.pp-form-row {
  display: flex;
  align-items: center;
  gap: var(--sp-3);
  min-height: var(--ctl-h);
  margin-bottom: var(--sp-3);
}
.pp-form-label {
  width: var(--col-md);
  flex: none;
  font-size: var(--fs-14);
  color: var(--fg-secondary);
}

/* \u2014\u2014 \u4EE3\u7801 / \u9884\u89C8\u5757 \u2014\u2014 */
.pp-pre {
  margin: 0;
  padding: var(--sp-3);
  font-family: var(--font-mono);
  font-size: var(--fs-13);
  line-height: var(--lh-20);
  color: var(--fg);
  background: var(--bg-subtle);
  border: 1px solid var(--border);
  border-radius: var(--radius-ctl);
  overflow: auto;
}
.pp-pre-scroll {
  max-height: calc(var(--row-h) * 12);
}
.pp-json-editor {
  width: 100%;
  min-height: calc(var(--row-h) * 6);
  padding: var(--sp-3);
  font-family: var(--font-mono);
  font-size: var(--fs-13);
  line-height: var(--lh-20);
  color: var(--fg);
  background: var(--bg-surface);
  border: 1px solid var(--border-strong);
  border-radius: var(--radius-ctl);
  resize: vertical;
}
.pp-json-editor:focus {
  outline: none;
  border-color: var(--accent);
  box-shadow: 0 0 0 2px var(--accent-tint);
}
.pp-textarea {
  width: 100%;
  min-height: calc(var(--row-h) * 6);
  padding: var(--sp-3);
  font-family: var(--font-mono);
  font-size: var(--fs-13);
  line-height: var(--lh-20);
  color: var(--fg);
  background: var(--bg-surface);
  border: 1px solid var(--border-strong);
  border-radius: var(--radius-ctl);
  resize: vertical;
}
.pp-textarea:focus {
  outline: none;
  border-color: var(--accent);
  box-shadow: 0 0 0 2px var(--accent-tint);
}

/* \u2014\u2014 \u63D0\u793A\u6761 \u2014\u2014 */
.pp-note {
  display: block;
  gap: var(--sp-2);
  padding: var(--sp-2) var(--sp-3);
  font-size: var(--fs-13);
  line-height: var(--lh-20);
  color: var(--fg);
  background: var(--bg-subtle);
  border: 1px solid var(--border);
  border-radius: var(--radius-ctl);
}
.pp-note-bad {
  color: var(--error);
  border-color: var(--error);
  background: var(--bg-surface);
}
.pp-note-warn {
  color: var(--warning);
  border-color: var(--warning);
  background: var(--bg-surface);
}
.pp-note-ok {
  color: var(--success);
  border-color: var(--success);
  background: var(--bg-surface);
}
.pp-error-text {
  color: var(--error);
  font-size: var(--fs-13);
  line-height: var(--lh-20);
  margin: var(--sp-1) 0;
}

/* \u2014\u2014 \u5217\u8868 / \u7ED3\u679C\u884C \u2014\u2014 */
.pp-list {
  display: flex;
  flex-direction: column;
  gap: var(--sp-1);
}
.pp-list-row {
  display: flex;
  align-items: center;
  gap: var(--sp-2);
  min-height: var(--row-h);
  padding: 0 var(--sp-2);
  font-size: var(--fs-14);
  color: var(--fg);
  text-decoration: none;
  border-radius: var(--radius-ctl);
  cursor: pointer;
}
.pp-list-row:hover {
  background: var(--bg-hover);
}
.pp-list-row[data-active="true"] {
  background: var(--bg-selected);
  color: var(--accent);
}
.pp-result-row {
  display: flex;
  align-items: center;
  gap: var(--sp-2);
  min-height: var(--ctl-h);
  padding: 0 var(--sp-2);
  font-size: var(--fs-13);
  border-bottom: 1px solid var(--border);
}
/* \u7ED3\u679C\u884C\uFF1A\u672B\u679A\u80F6\u56CA\u9760\u53F3\u3001\u9519\u8BEF/\u8BF4\u660E\u6587\u5B57\u5403\u5269\u4F59\u5BBD\uFF08\u66FF\u4EE3\u9010\u884C\u5185\u8054 marginLeft:auto\uFF09 */
.pp-result-row > .pp-pill:last-of-type {
  margin-left: auto;
}
.pp-result-row > .pp-meta {
  flex: 1;
  min-width: 0;
}

/* \u2014\u2014 \u72B6\u6001\u8272\u6587\u672C \u2014\u2014 */
.pp-ok { color: var(--success); }
.pp-warn { color: var(--warning); }
.pp-bad { color: var(--error); }
.pp-accent { color: var(--accent); }

/* \u2014\u2014 \u5143\u4FE1\u606F / \u7701\u7565 \u2014\u2014 */
.pp-meta {
  font-size: var(--fs-12);
  line-height: var(--lh-18);
  color: var(--fg-tertiary);
}
.pp-mono {
  font-family: var(--font-mono);
  font-size: var(--fs-13);
}
.pp-ellipsis {
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  min-width: 0;
}
.pp-scroll {
  overflow: auto;
  min-height: calc(var(--row-h) * 0);
}
/* \u8868\u683C\u5BB9\u5668\uFF1A\u7A84\u680F\u91CC\u6A2A\u5411\u6EDA\u52A8\uFF0C\u4FDD\u6301\u5217\u5BBD\u53EF\u8BFB\u3002
   \u4E0D\u8981\u518D\u5199 .pp-table-wrap .pp-table{min-width:100%}\uFF1A\u8868\u683C\u6700\u5C0F\u5BBD\u5EA6\u7531 ParamTable
   \u6309\u5217\u5BBD\u5408\u8BA1\u5185\u8054\u7ED9\u51FA\uFF0C\u8FD9\u6761\u9009\u62E9\u5668\u4F1A\u628A\u5B83\u8986\u76D6\u6210 100%\uFF0C\u5217\u5C31\u53C8\u80FD\u88AB\u538B\u584C\u3002 */
.pp-table-wrap {
  overflow-x: auto;
  overflow-y: hidden;
  /* flex/grid \u5B50\u9879\u9ED8\u8BA4 min-width:auto\uFF0C\u4F1A\u88AB\u8868\u683C\u5185\u8054 min-width \u9876\u5F00\u5BB9\u5668\uFF0C
     \u5728 .pp-pane / .pp-debug-tabbody \u91CC\u8868\u73B0\u4E3A\u6574\u9875\u6A2A\u5411\u6EA2\u51FA\u3002\u8FD9\u91CC\u663E\u5F0F\u538B\u5230 0\u3002 */
  min-width: 0;
  max-width: 100%;
  /* \u8868\u683C\u5916\u5C42\u5305\u4E00\u5708\u7EC6\u8FB9\u6846 + \u5706\u89D2\uFF081px \u8FB9\u6846 / \u5706\u89D2 / overflow hidden\uFF09\uFF0C
     \u662F Params / Headers / Cookies / Body \u56DB\u9875\u7B7E\u7684\u5171\u540C\u5916\u89C2\u3002 */
  border: 1px solid var(--border);
  border-radius: var(--radius-card);
}
/* \u7A7A\u8868\uFF08\u53EA\u6709\u4E00\u6761\u300C+ \u6DFB\u52A0\u53C2\u6570\u300D\u865A\u7EBF\u884C\uFF09\u4E0D\u753B\u5916\u6846\uFF1A\u53C2\u6570\u8868\u65E0\u6570\u636E\u65F6\u53EA\u7559\u90A3\u6761\u865A\u7EBF\u884C\uFF0C
   \u6CA1\u6709\u6574\u5757\u5706\u89D2\u6846\u3002:has() \u5728 Chromium/WebKit/Firefox 119+ \u5747\u5DF2\u652F\u6301\uFF0C
   \u4E0D\u652F\u6301\u65F6\u9000\u5316\u4E3A\u300C\u5E26\u5916\u6846\u300D\uFF0C\u4E0D\u5F71\u54CD\u529F\u80FD\u3002 */
.pp-table-wrap:has(> .pp-table) {
  /* \u6709\u771F\u5B9E\u8868\u683C\u65F6\u4FDD\u7559\u5916\u6846 */
}
.pp-table-wrap:has(> .pp-table-empty-add) {
  border: none;
  border-radius: 0;
}
.pp-aside-sticky {
  position: sticky;
  top: var(--sp-4);
}
.pp-md-list {
  margin: 0 0 var(--sp-2) 0;
  padding-left: var(--sp-5);
}

/* \u2014\u2014 \u7EDF\u8BA1\u5757 \u2014\u2014 */
.pp-stats {
  display: grid;
  /* \u4FA7\u8FB9\u680F\u53EF\u7528\u5BBD\u7EA6 500px\uFF1A96px \u8D77\u8DF3\u53EF\u7A33\u5B9A\u6392 4 \u5217\uFF08\u7EDF\u8BA1\u6761\u662F\u4E00\u884C\u56DB\u5757\uFF09 */
  grid-template-columns: repeat(auto-fit, minmax(96px, 1fr));
  gap: var(--sp-2);
}
/* \u7A84\u5BB9\u5668\uFF1A4 \u5757\u5404\u53EA\u5269 ~110px\uFF0C\u300C2026-11-19 09:41\u300D\u88AB\u622A\u6210\u300C2026-11-1\u2026\u300D\u3002
   \u4E24\u5217\u8BA9\u6BCF\u5757 240px\uFF0C\u65F6\u95F4\u4E0E\u6570\u5B57\u90FD\u5B8C\u6574\u3002 */
@container ppmain (max-width: 640px) {
  .pp-stats {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}
.pp-stat {
  display: flex;
  flex-direction: column;
  gap: var(--sp-1);
  padding: var(--sp-2) var(--sp-3);
  min-width: 0;
  background: var(--bg-surface);
  border: 1px solid var(--border);
  border-radius: var(--radius-card);
}
.pp-stat-value {
  /* \u7EDF\u8BA1\u6570\u5B57\u5728\u7A84\u680F\u91CC\u4E0D\u80FD\u7528 24px\uFF08\u4F1A\u6362\u884C\u628A\u56DB\u5757\u6491\u6210\u4E24\u884C\uFF09\uFF0C18px \u4E0E\u9762\u677F\u5185\u6570\u503C\u540C\u6863 */
  font-size: var(--fs-16);
  line-height: var(--lh-24);
  font-weight: var(--fw-semibold);
  color: var(--fg-strong);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.pp-stat-label {
  font-size: var(--fs-12);
  line-height: var(--lh-18);
  color: var(--fg-secondary);
}

/* \u2014\u2014 \u603B\u89C8 \u2014\u2014 */
/* \u6982\u89C8\u6458\u8981\u533A\uFF1A\u6574\u5757\u5C45\u4E2D\u3001\u6700\u5927\u5BBD 1200\u3001\u9876\u90E8\u7559 20px */
.pp-ov-summary {
  display: flex;
  flex-direction: column;
  gap: var(--sp-2);
}
/* \u6982\u89C8\u7EDF\u8BA1\u6570\u5B57\uFF1A\u9AD8 34 / \u5B57\u53F7 24 / \u884C\u9AD8 34 */
.pp-ov-summary-num {
  font-size: var(--fs-24);
  line-height: var(--lh-24);
  font-weight: 700;
  color: var(--fg-strong);
}
/* \u6982\u89C8\u63CF\u8FF0\u6587\u5B57\uFF1A12px / 17px \u884C\u9AD8 / \u6B21\u7EA7\u6587\u5B57 */
.pp-ov-summary-desc {
  margin: 0;
  font-size: var(--fs-12);
  line-height: var(--lh-18);
  color: var(--fg-secondary);
}
/* \u6982\u89C8\u6A21\u5757\u5206\u533A\uFF08\u6700\u5927\u5BBD 640 / \u4E0A\u4E0B 20px \u5185\u8FB9\u8DDD\uFF09\u4E0E\u8BA1\u6570\u884C */
.pp-ov-modules {
  display: flex;
  flex-direction: column;
  gap: var(--sp-5);
  padding: var(--sp-5) var(--sp-6);
}
.pp-ov-counts {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: var(--sp-4);
}
.pp-ov-count {
  display: flex;
  flex-direction: column;
  gap: var(--sp-1);
  min-width: 0;
}
/* \u8BA1\u6570\u6570\u5B57\uFF08\u52A0\u7C97\u3001\u6BD4\u6807\u7B7E\u5927\u4E00\u6863\uFF09 */
.pp-ov-count-num {
  font-size: var(--fs-18);
  line-height: var(--lh-24);
  font-weight: 700;
  color: var(--fg-strong);
}
/* \u8BA1\u6570\u6807\u7B7E\uFF1A12px \u4E09\u7EA7\u6587\u5B57 */
.pp-ov-count-label {
  font-size: var(--fs-12);
  line-height: var(--lh-18);
  color: var(--fg-tertiary);
}
/* 1px \u7AD6\u5206\u9694\uFF08\u9AD8 12px\uFF0C\u5C45\u4E2D\uFF1B\u9AD8\u5EA6\u6309 sp-3 \u6D3E\u751F\uFF09 */
.pp-ov-divider {
  width: 1px;
  height: calc(var(--sp-3));
  background: var(--border);
}
/* \u529F\u80FD\u5165\u53E3\u533A\uFF1Aflex / gap 20 / margin-top 20 */
.pp-ov-functions {
  display: flex;
  flex-wrap: wrap;
  gap: var(--sp-5);
  align-items: flex-start;
}
/* \u5DE6\u5217\uFF1Aflex:1 / min-width 356 */
.pp-ov-left {
  display: flex;
  flex-direction: column;
  gap: var(--sp-4);
  flex: 1 1 240px;
  min-width: 0;
}
/* \u53F3\u5217\uFF1Amin-width 240 / max-width 320 */
.pp-ov-right {
  display: flex;
  flex-direction: column;
  gap: var(--sp-1);
  flex: 0 1 240px;
  min-width: 0;
}
/* \u53F3\u5217\u52A8\u4F5C\u884C\uFF1Apadding 8 / radius 8 / hover \u6362\u5E95 */
.pp-ov-action {
  display: flex;
  align-items: center;
  gap: var(--sp-2);
  padding: var(--sp-2);
  border-radius: var(--radius-card);
  font-size: var(--fs-14);
  line-height: var(--lh-22);
  color: var(--fg);
  text-decoration: none;
}
.pp-ov-action:hover {
  background: var(--bg-hover);
}
/* \u5F53\u524D\u9879\u76EE\u884C\uFF1A\u6807\u7B7E + \u53EA\u8BFB\u503C + \u7A7A\u6001\u63D0\u793A */
.pp-ov-current {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: var(--sp-2);
}
.pp-ov-current-value {
  width: 200px;
  flex: 0 1 auto;
}
.pp-ov-form {
  display: flex;
  flex-direction: column;
  gap: var(--sp-3);
}
/* \u529F\u80FD\u5361\uFF08radius 10 / \u53F3\u4E0B\u89D2\u6C34\u5370\u56FE\u6807\uFF09 */
.pp-ov-cards {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: var(--sp-4);
}
.pp-ov-card {
  display: flex;
  flex-direction: column;
  gap: var(--sp-2);
  align-items: flex-start;
}
.pp-ov-card-title {
  font-size: var(--fs-14);
  line-height: var(--lh-22);
  font-weight: 600;
  color: var(--fg-strong);
}
.pp-ov-card-info {
  margin: 0;
  font-size: var(--fs-12);
  line-height: var(--lh-18);
  color: var(--fg-secondary);
  flex: 1;
}

/* \u2014\u2014 \u603B\u89C8\uFF1A\u9879\u76EE\u5361\u7247\u7F51\u683C \u2014\u2014 */
.pp-overview-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  gap: var(--sp-4);
}
/* \u7F51\u683C\u91CC\u7684\u7A7A\u6001\uFF1A\u6A2A\u8D2F\u6574\u884C\uFF08auto-fill \u4E0B\u9ED8\u8BA4\u53EA\u5360\u7B2C\u4E00\u6761 280px \u8F68\u9053\uFF09 */
.pp-overview-grid > .pp-empty {
  grid-column: 1 / -1;
}

/* \u2014\u2014 \u8C03\u8BD5\uFF1A\u6574\u9875 padding 10px \u2014\u2014 */
/* \u8C03\u8BD5\u9875\uFF1Awidth/height 100%\u3001padding 10px\u3001overflow auto\u3002
   \u5355\u680F\u7ED3\u6784\u2014\u2014\u63A5\u53E3\u6811\u7531\u5DE6\u4FA7\u5168\u5C40\u5BFC\u822A\u627F\u62C5\uFF0C\u9875\u9762\u5185\u4E0D\u518D\u81EA\u5E26\u3002 */
.pp-debug-page {
  /* \u8C03\u8BD5\u9875\u5BB9\u5668\uFF1Awidth/height 100% + padding 10px + overflow auto\u3002
     position: relative \u662F .pp-debug-topbar \u7EDD\u5BF9\u5B9A\u4F4D\u7684\u53C2\u7167\u3002
     padding-top \u989D\u5916\u52A0\u4E00\u4E2A\u9876\u680F\u9AD8\uFF1AtopBar \u662F\u7EDD\u5BF9\u5B9A\u4F4D\u300154px \u9AD8\uFF0C\u4E0D\u9884\u7559\u4F1A\u538B\u4F4F URL \u884C\u3002 */
  position: relative;
  width: 100%;
  height: 100%;
  padding: var(--page-pad);
  padding-top: var(--page-pad);
  overflow: auto;
}
/* \u8C03\u8BD5\u4E3B\u4F53\uFF08\u8C03\u8BD5\u9875\u91CC\u6CA1\u6709\u5361\u7247\u5C42\uFF09\uFF1A\u7EB5\u5411\u6392\u5E03\u3001\u65E0\u8FB9\u6846\u65E0\u5E95\u8272\u3001gap 0\uFF0C
   \u8BF7\u6C42\u533A\u4E0E\u54CD\u5E94\u533A\u4E4B\u95F4\u53EA\u9760\u4E00\u6761 .pp-dashline \u865A\u7EBF\u5206\u5F00\u3002 */
.pp-debug-split {
  display: flex;
  flex-direction: column;
  /* gap 0\uFF1A\u8BF7\u6C42\u533A\u4E0E\u54CD\u5E94\u533A\u53EA\u9760 .pp-dashline \u4E00\u6761\u865A\u7EBF\u5206\u5F00 */
  gap: 0;
  /* \u9AD8\u5EA6\u94FE\uFF08origin/master\uFF09\uFF1A\u63A5\u4E0A .pp-page-flush \u7684 height:100%\uFF0C\u9875\u9AD8 = \u4E3B\u533A\u89C6\u53E3\u9AD8\uFF0C
     \u300C\u54CD\u5E94\u533A\u5360\u6EE1\u5269\u4F59\u9AD8\u5EA6\u3001\u53D1\u9001\u6309\u94AE\u5E38\u9A7B\u53EF\u8FBE\u300D\u624D\u771F\u6B63\u751F\u6548\uFF08\u6B64\u524D\u9AD8\u5EA6\u94FE\u65AD\u88C2\u6574\u9875\u6EDA\uFF09\u3002
     \u9875\u5185\u8FB9\u8DDD\u7531\u5916\u5C42 .pp-debug-page \u7684 var(--page-pad) \u627F\u62C5\uFF08\u672C\u5730\u7ED3\u6784\uFF09\uFF0C\u6B64\u5904\u4E0D\u518D\u53E0
     master \u539F\u6709\u7684 padding / padding-right(calc ... --layout-pad)\uFF0C\u907F\u514D\u53CC\u91CD\u5185\u8FB9\u8DDD\u3002 */
  height: 100%;
  min-height: 0;
}

/* \u2014\u2014 \u8C03\u8BD5\u53F0 topBar \u2014\u2014
   \u539F absolute \u65B9\u6848\uFF1Aposition absolute / top 0 / right 10px / height 54px /
   padding 10px 0 3px / z-index 9 / display flex / gap 8px\u3002
   \u9879\u76EE\u3001\u63A5\u53E3\u3001\u73AF\u5883\u4E09\u4E2A\u4E0B\u62C9 + \u4FDD\u5B58 / \u8FD0\u884C / \u66F4\u591A
   \u4E09\u4E2A 70px \u6309\u94AE\u5168\u5728\u8FD9\u91CC\uFF0C\u4E0D\u5728\u9875\u5934\u4E5F\u4E0D\u5728\u9875\u5C3E\u3002
   align-items \u7528 flex-start \u4E0D\u7528 center\uFF1A\u300C\u66F4\u591A\u300D\u662F <details>\uFF0C\u5C55\u5F00\u540E\u9AD8\u5EA6\u53D8\u5927\uFF0C
   \u5C45\u4E2D\u4F1A\u8BA9\u6309\u94AE\u4E0A\u4E0B\u8DF3\u3002 */
/* \u9876\u680F\uFF1A\u53EA\u653E\u52A8\u4F5C\u6309\u94AE\uFF0C\u53F3\u5BF9\u9F50\u3002
   \u7EDD\u5BF9\u5B9A\u4F4D\u65B9\u6848\u4F1A\u628A\u5B83\u9489\u5728\u53F3\u4E0A\u89D2\u3001\u8BA9\u8BF7\u6C42\u884C\u4E0E\u5B83\u89C6\u89C9\u91CD\u53E0\uFF1B
   \u6211\u4EEC\u7684\u5BB9\u5668\u53EA\u6709 455~840px\uFF0C\u91CD\u53E0\u4F1A\u6321\u4F4F\u63A7\u4EF6\uFF0C\u6545\u6539\u4E3A\u6B63\u5E38\u6587\u6863\u6D41\u7684\u4E00\u884C\uFF0C
   \u53BB\u6389\u7EDD\u5BF9\u5B9A\u4F4D\u4E0E\u4E3A\u5B83\u8BA9\u4F4D\u7684 padding-top\u3002 */
.pp-debug-topbar {
  display: flex;
  flex-wrap: nowrap;
  align-items: center;
  justify-content: flex-end;
  gap: var(--sp-2);
  min-width: 0;
  margin-bottom: var(--sp-2);
}
.pp-debug-topbar .pp-select,
.pp-debug-topbar .pp-input {
  height: var(--ctl-h);
}
/* topbar \u91CC\u7684\u63A5\u53E3\u540D\u8F93\u5165\uFF1A\u5403\u5269\u4F59\u5BBD\u5EA6\uFF0C\u4E0E\u53F3\u4FA7\u4E09\u4E2A\u52A8\u4F5C\u6309\u94AE\u540C\u4E00\u884C */
.pp-debug-topbar > .pp-debug-name {
  flex: 1;
  min-width: 0;
}
/* \u9876\u680F\u6309\u94AE\u7EC4\uFF08\u4FDD\u5B58 / \u8FD0\u884C / \u66F4\u591A\u4E09\u4E2A\u52A8\u4F5C\u6309\u94AE\uFF09\uFF1A
   \u6BCF\u4E2A 70px \u5BBD\u3001\u5DE6\u95F4\u8DDD 10px\u3002 */
.pp-debug-actions,
.pp-debug-topbar .pp-overview-actions {
  display: inline-flex;
  align-items: center;
  flex: none;
  margin-left: auto;
}
.pp-debug-actions > .pp-btn,
.pp-debug-topbar .pp-overview-actions > .pp-btn {
  flex: none;
  width: var(--debug-action-w);
  margin-left: var(--debug-gap);
}
/* \u300C\u66F4\u591A\u300D\uFF08\u6309\u94AE + \u5F39\u51FA\u5C42\uFF09\uFF1A\u6309\u94AE\u540C\u6837 70px\uFF1B
   \u5C55\u5F00\u540E\u83DC\u5355\u9879\u7AD6\u6392\u5728\u6309\u94AE\u6B63\u4E0B\u65B9\u53F3\u5BF9\u9F50\uFF0C\u9762\u677F = surface \u5E95 + 1px \u8FB9 + \u5706\u89D2 + \u9634\u5F71\u3002 */
.pp-debug-more {
  position: relative;
  display: flex;
  flex: none;
  align-self: stretch;
  align-items: flex-start;
  margin-left: var(--debug-gap);
}
.pp-debug-more > summary {
  width: var(--debug-action-w);
  list-style: none;
  cursor: pointer;
}
.pp-debug-more > summary::-webkit-details-marker {
  display: none;
}
.pp-debug-more[open] {
  flex-direction: column;
  align-items: flex-end;
  z-index: 10;
}
.pp-debug-more > .pp-btn-link {
  display: flex;
  align-items: center;
  justify-content: flex-start;
  width: var(--debug-more-w);
  height: var(--menu-item-h);
  padding: 0 var(--sp-2);
  background: var(--bg-surface);
  border-left: 1px solid var(--border);
  border-right: 1px solid var(--border);
  border-radius: 0;
  box-shadow: var(--shadow-popover);
}
.pp-debug-more > .pp-btn-link:first-of-type {
  margin-top: var(--sp-1);
  border-top: 1px solid var(--border);
  border-top-left-radius: var(--radius-card);
  border-top-right-radius: var(--radius-card);
}
.pp-debug-more > .pp-btn-link:last-of-type {
  border-bottom: 1px solid var(--border);
  border-bottom-left-radius: var(--radius-card);
  border-bottom-right-radius: var(--radius-card);
}
/* \u5143\u4FE1\u606F\u884C\uFF1A\u73AF\u5883\u9009\u62E9 + \u5B9E\u9645\u5730\u5740 + \u53D8\u91CF + \u5386\u53F2\u5165\u53E3\uFF0C\u538B\u6210\u4E00\u884C */
/* \u901A\u7528\u4E24\u680F\uFF08\u5DE6\u5217\u8868 + \u53F3\u8BE6\u60C5\uFF09\uFF1Aschema / test \u4E24\u9875\u5171\u7528\u3002
   debug \u9875\u4E0D\u7528\u5B83\u2014\u2014\u8C03\u8BD5\u53F0\u662F\u5355\u680F\u7ED3\u6784\uFF1Bmock/env/flow \u6709\u81EA\u5DF1\u7684\u540C\u6784\u5E03\u5C40\u7C7B\u3002 */
.pp-debug-layout {
  display: grid;
  /* \u5DE6\u5217\u4E0E\u5DE5\u4F5C\u53F0\u5DE6\u9762\u677F\u540C\u5BBD\uFF08270px\uFF09\u3002
     --panel-w \u4FDD\u6301 240px \u4F9B\u5176\u5B83\u5904\u4F7F\u7528\uFF0C\u8FD9\u91CC\u5355\u72EC\u53D6 --sider-w\u3002 */
  grid-template-columns: var(--sider-w) minmax(0, 1fr);
  /* \u8D34\u8FB9\u6574\u5217\uFF1A\u5DE6\u53F3\u4E24\u5217\u76F4\u63A5\u76F8\u90BB\uFF0C\u65E0\u95F4\u8DDD */
  gap: 0;
  align-items: stretch;
  /* \u6491\u6EE1\u7236\u7EA7\u5269\u4F59\u9AD8\u5EA6\uFF1A\u5DE6\u6811\u662F\u901A\u9AD8\u6574\u5217\uFF0C\u5185\u5BB9\u4E0D\u8DB3\u65F6\u4E5F\u5230\u5E95\u3002
     \u7236\u7EA7\u662F flex column\uFF0C\u7528 flex \u800C\u4E0D\u662F height:100%\uFF08\u540E\u8005\u5728 flex item \u4E0A\u4E0D\u53EF\u9760\uFF09\u3002 */
  flex: 1 1 auto;
  min-height: 0;
}
/* \u8F68\u9053\u5BBD\u5EA6\u7531 grid \u51B3\u5B9A\uFF0C\u5DE6\u5217\u81EA\u8EAB\u4E0D\u518D\u5B9A\u5BBD\uFF08.pp-panel \u5E26 width:var(--panel-w)\uFF0C
   \u4F1A\u6BD4 270px \u8F68\u9053\u7A84 30px \u7559\u767D\uFF09\u3002 */
.pp-debug-layout > .pp-panel {
  width: auto;
}
/* \u5806\u53E0\u65AD\u70B9\u7EDF\u4E00 820px\uFF08env/mock/flow \u540C\u503C\uFF09\uFF1A\u4E3B\u533A 400~820px \u65F6\u4E24\u680F\u5E76\u6392\u4F1A\u628A\u53F3\u533A\u538B\u5230\u4E0D\u53EF\u8BFB */
@container ppmain (max-width: 820px) {
  .pp-debug-layout {
    grid-template-columns: minmax(0, 1fr);
  }
}
/* \u5168\u5C40\u641C\u7D22\u9875\uFF1A\u4E00\u6761\u641C\u7D22\u6761 + \u5206\u7EC4\u7ED3\u679C\u3002
   \u539F\u6765\u300C\u641C\u7D22\u300D\u6309\u94AE\u5728\u9875\u5934\u3001\u8F93\u5165\u6846\u5728\u4E0B\u65B9\u7684\u5361\u7247\u91CC\uFF0C\u4E00\u6B21\u641C\u7D22\u8981\u8DE8\u4E24\u4E2A\u533A\u57DF\uFF1B
   \u4E09\u7EC4\u7ED3\u679C\u53C8\u90FD\u585E\u8FDB\u4E00\u5F20\u5361\u7247\uFF0C\u7A7A\u7EC4\u4E5F\u5360\u4F4D\uFF0CURL \u88AB margin-left:auto \u7529\u5230\u8FDC\u7AEF\u3002 */
.pp-search-bar {
  display: flex;
  align-items: center;
  gap: var(--sp-2);
  flex-wrap: wrap;
  padding: var(--sp-3);
  background: var(--bg-surface);
  border: 1px solid var(--border);
  border-radius: var(--radius-card);
}
.pp-search-project {
  flex: none;
  width: 120px;
}
.pp-search-input {
  flex: 1;
  min-width: 160px;
}
.pp-search-btn {
  flex: none;
  min-width: 72px;
}
.pp-search-source {
  /* \u4E0E\u6765\u6E90\u533A/\u7ED3\u679C\u533A\u7684\u95F4\u8DDD\u4EA4\u7ED9 .pp-overview-content \u7684 gap\uFF0C\u4E0D\u518D\u81EA\u5E26 margin \u53E0\u52A0 */
  margin: 0;
}
.pp-search-hint {
  display: flex;
  min-height: calc(var(--row-h) * 6);
}
.pp-search-results {
  display: flex;
  flex-direction: column;
  gap: var(--sp-3);
}
.pp-search-group {
  background: var(--bg-surface);
  border: 1px solid var(--border);
  border-radius: var(--radius-card);
  overflow: hidden;
}
/* \u5206\u7EC4\u5934\uFF1A\u53EF\u6298\u53E0\uFF0C\u6574\u884C\u53EF\u70B9 */
.pp-search-group-head {
  display: flex;
  align-items: center;
  gap: var(--sp-2);
  width: 100%;
  height: var(--ctl-h);
  padding: 0 var(--sp-3);
  font-family: var(--font-sans);
  font-size: var(--fs-13);
  color: var(--fg-secondary);
  text-align: left;
  background: var(--bg-subtle);
  border: none;
  border-bottom: 1px solid var(--border);
  cursor: pointer;
}
.pp-search-group-head:hover {
  color: var(--fg);
}
/* \u641C\u7D22\u9875\u5206\u7EC4\u5934\u662F 32px \u7684\u53EF\u70B9\u6298\u53E0\u6309\u94AE\uFF0C\u91CC\u9762\u7684 .pp-tree-group \u6309\u6811\u5206\u7EC4\u884C\u53D6 35px \u4F1A\u6491\u7834\u6309\u94AE\uFF1B
   \u8FD9\u4E00\u5904\u9000\u56DE\u5185\u5BB9\u9AD8\u5EA6\uFF08\u5206\u7EC4\u5934\u81EA\u5DF1\u5DF2\u5B9A\u9AD8\uFF09\u3002 */
.pp-search-group-head .pp-tree-group {
  height: auto;
  margin: 0;
  padding: 0;
}
.pp-search-caret {
  flex: none;
  width: 12px;
  font-size: var(--fs-12);
  color: var(--fg-tertiary);
}
.pp-search-group-label {
  font-weight: var(--fw-medium);
  color: var(--fg-strong);
}
.pp-search-count {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex: none;
  /* \u8BA1\u6570\u5FBD\u6807\u4E0E .pp-method/.pp-pill \u540C\u6863\uFF1A\u5B9A\u9AD8 --pill-h\uFF0C\u4E0D\u518D\u9760 line-height \u6491\u51FA */
  height: var(--pill-h);
  min-width: var(--pill-h);
  padding: 0 var(--sp-1);
  font-size: var(--fs-12);
  line-height: 1;
  color: var(--fg-tertiary);
  text-align: center;
  background: var(--bg-surface);
  border: 1px solid var(--border);
  border-radius: var(--radius-pill);
}
.pp-search-list {
  padding: var(--sp-1) var(--sp-2) var(--sp-2);
}
.pp-search-row {
  gap: var(--sp-2);
}
/* \u975E\u63A5\u53E3\u6761\u76EE\uFF08\u6A21\u578B / \u76EE\u5F55\uFF09\u7528\u4E00\u4E2A\u5C0F\u5706\u70B9\u5360\u4F4D\uFF0C\u4FDD\u6301\u4E09\u884C\u7F29\u8FDB\u5BF9\u9F50 */
/* \u975E\u63A5\u53E3\u6761\u76EE\uFF08\u6A21\u578B / \u76EE\u5F55\uFF09\uFF1A\u7528\u4E00\u4E2A\u4E0E method \u5FBD\u6807\u540C\u5BBD\u7684\u5C0F\u5706\u70B9\u5360\u4F4D\uFF0C
   \u4FDD\u8BC1\u4E09\u7EC4\u7684\u540D\u79F0\u5217\u5DE6\u8FB9\u7F18\u5BF9\u9F50\u3002method \u5FBD\u6807 min-width 44px\u3002 */
.pp-search-dot {
  flex: none;
  width: calc(var(--scrollbar));
  height: calc(var(--scrollbar));
  margin: 0 19px;
  background: var(--fg-tertiary);
  border-radius: var(--radius-pill);
}
.pp-search-name {
  flex: 0 1 auto;
  font-size: var(--fs-13);
}
.pp-search-sub {
  /* \u9760\u53F3\u4F46\u4E0D\u5403\u6EE1\uFF1A\u540D\u79F0\u4E0E URL \u4E4B\u95F4\u7559 16px \u8D77\uFF0C\u957F\u540D\u79F0\u65F6 URL \u8BA9\u4F4D */
  flex: 0 1 auto;
  margin-left: var(--sp-4);
  text-align: right;
}
/* \u9875\u5934\u7EDF\u8BA1\uFF1A\u4E0D\u53C2\u4E0E\u6536\u7F29\uFF0C\u7A84\u680F\u91CC\u4E5F\u5B8C\u6574\u663E\u793A */
.pp-search-summary {
  flex: none;
  white-space: nowrap;
}
.pp-search-mark {
  padding: 0 1px;
  color: var(--fg-strong);
  font-weight: var(--fw-semibold);
  background: var(--accent-tint);
  border-radius: 2px;
}
/* \u5BFC\u5165\u5BFC\u51FA\u9875\uFF08\u300C\u5BFC\u5165\u5BFC\u51FA\u6570\u636E\u300D\u9875\uFF09\uFF1A\u9875\u7B7E\u5206\u533A + \u5DE6\u683C\u5F0F\u5217\u8868 + \u53F3\u5185\u5BB9\u3002
   \u539F\u6765\u300C\u5BFC\u5165 / \u5BFC\u51FA\u300D\u4E24\u5217\u5E76\u6392\uFF0C\u5404\u53EA\u5269 240px\uFF1Atextarea \u4E0E\u6309\u94AE\u7EC4\u90FD\u6362\u884C\uFF0C
   \u4EE3\u7801\u751F\u6210\u518D\u5355\u72EC\u5360\u4E00\u6574\u5F20\u5361\uFF0C\u4E09\u5757\u9AD8\u5EA6\u53C2\u5DEE\u3002 */
/* \u5BFC\u5165\u5BFC\u51FA\u9875\u4E09\u5206\u533A\uFF1A\u8D34\u8FB9\u6574\u5217\uFF08\u540C\u4E00\u53E3\u5F84\uFF09\uFF0C
   \u5DE6\u683C\u5F0F\u5217\u8868 168px \u7070\u5E95\u3001\u53F3\u4E3B\u533A\u767D\u5E95\uFF0C\u4E2D\u95F4 1px \u5206\u9694\u3002 */
.pp-io-layout {
  display: flex;
  flex-direction: column;
  flex: 1 1 auto;
  min-height: 0;
  background: var(--bg-surface);
  border: 0;
  border-radius: 0;
  overflow: hidden;
}
/* \u5206\u9694\u7EBF\u5DF2\u7531 .pp-tabs::before \u7EDF\u4E00\u753B\uFF08\u4E0D\u5360\u9AD8\u5EA6\uFF09\u3002\u6B64\u5904\u4E0D\u80FD\u518D\u5199 border-bottom\uFF1A
   border-box \u4E0B min-height:48 + 1px border \u4F1A\u7B97\u51FA 49\uFF0C\u4E0E 48 \u5DEE 1px\u3002 */
.pp-io-body {
  display: grid;
  grid-template-columns: var(--sider-w) minmax(0, 1fr);
  min-height: 0;
  flex: 1 1 auto;
}
@container ppmain (max-width: 720px) {
  .pp-io-body {
    grid-template-columns: minmax(0, 1fr);
  }
  /* \u5806\u53E0\u540E\u683C\u5F0F\u5217\u8868\u6539\u6210\u6A2A\u5411\u53EF\u6EDA\u7684\u4E00\u884C */
  .pp-io-layout .pp-io-side {
    flex-direction: row;
    flex-wrap: nowrap;
    overflow-x: auto;
    border-right: none;
    border-bottom: 1px solid var(--border);
    padding: var(--sp-2);
  }
  .pp-io-layout .pp-io-side-title {
    display: none;
  }
  .pp-io-layout .pp-io-item {
    flex: none;
    white-space: nowrap;
  }
  /* \u5806\u53E0\u540E\u4E3B\u533A\u72EC\u5360\u6574\u5BBD\uFF0C\u4F46 grid \u5B50\u9879\u9ED8\u8BA4 min-width:auto \u4F1A\u88AB\u5185\u5BB9\u9876\u5F00\uFF0C
     \u8868\u73B0\u4E3A\u300C\u6E05\u7A7A\u300D\u6309\u94AE\u88AB\u5207\u6389\u4E00\u534A\u3002\u8FD9\u91CC\u663E\u5F0F\u538B\u5230 0\u3002 */
  .pp-io-layout .pp-io-main {
    min-width: 0;
    padding: var(--sp-3);
    padding-right: calc(var(--sp-3) + var(--sp-1));
  }
}
/* \u5BFC\u5165\u5BFC\u51FA\u9875\u5DE6\u5217\u540C\u65F6\u6302 .pp-io-side \u4E0E .pp-panel\uFF1A\u5185\u8FB9\u8DDD/\u5E95\u8272\u4EE5 .pp-panel \u4E3A\u51C6
   \uFF08\u767D\u5E95\u8D34\u8FB9 + \u53F3\u5206\u9694\u7EBF\uFF09\uFF0C\u4E0E\u5176\u4F59\u4E03\u9875\u5DE6\u9762\u677F\u4E00\u81F4\u3002
   .pp-io-side \u53EA\u4FDD\u7559\u5B83\u81EA\u5DF1\u7684\u6392\u7248\u804C\u8D23\u3002 */
/* \u5DE6\u683C\u5F0F\u5217\u8868\uFF1A\u5DF2\u4F5C\u4E3A .pp-split \u7B2C\u4E00\u5217\uFF08\u8FB9\u6846/\u5BBD\u5EA6\u7531 .pp-panel \u63D0\u4F9B\uFF09\uFF0C
   \u8FD9\u91CC\u53EA\u4FDD\u7559\u7EB5\u5411\u6392\u5E03\u4E0E\u95F4\u8DDD\u3002 */
.pp-io-side {
  display: flex;
  flex-direction: column;
  gap: 1px;
  padding: 0;
}
.pp-io-side-title {
  padding: var(--sp-1) var(--sp-2) var(--sp-2);
  font-size: var(--fs-12);
  color: var(--fg-tertiary);
}
.pp-io-item {
  display: flex;
  align-items: center;
  height: var(--ctl-h);
  padding: 0 var(--sp-2);
  font-family: var(--font-sans);
  font-size: var(--fs-13);
  color: var(--fg-secondary);
  text-align: left;
  background: transparent;
  border: none;
  border-radius: var(--radius-ctl);
  cursor: pointer;
}
.pp-io-item:hover {
  color: var(--fg);
  background: var(--bg-hover);
}
.pp-io-item[data-active="true"] {
  color: var(--accent);
  background: var(--accent-tint);
  font-weight: var(--fw-medium);
}
.pp-io-main {
  min-width: 0;
  /* \u53F3\u4FA7\u6BD4\u5DE6\u4FA7\u591A\u7559 4px\uFF1A\u5361\u7247\u53F3\u8FB9\u6846 + \u6EDA\u52A8\u6761\u5728\u7A84\u680F\u91CC\u4F1A\u8D34\u4F4F textarea/\u6309\u94AE */
  padding: var(--sp-4) var(--sp-4) var(--sp-4) var(--sp-4);
  padding-right: calc(var(--sp-4) + var(--sp-1));
}
.pp-io-head {
  display: flex;
  align-items: center;
  gap: var(--sp-2);
  flex-wrap: wrap;
  margin-bottom: var(--sp-2);
}
.pp-io-title {
  font-size: var(--fs-14);
  font-weight: var(--fw-semibold);
  color: var(--fg-strong);
}
/* head \u662F flex + flex-wrap\uFF1A\u5B50\u9879\u9ED8\u8BA4\u53EF\u6536\u7F29\uFF0C\u7A84\u680F\u91CC\u300C\u6E05\u7A7A\u300D\u4F1A\u88AB\u538B\u5230 42px \u628A\u5B57\u88C1\u6389\u3002
   \u6807\u9898\u5141\u8BB8\u7701\u7565\uFF0C\u6309\u94AE\u4E00\u5F8B\u4E0D\u6536\u7F29\u3002 */
.pp-io-head > .pp-io-title {
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.pp-io-head > .pp-btn {
  flex: none;
  /* \u4E24\u5B57\u6309\u94AE\uFF08\u6E05\u7A7A\uFF09\u5728 42px \u65F6\u8D34\u8FB9\uFF0C\u7ED9\u4E00\u70B9\u4F59\u91CF */
  min-width: 56px;
}
.pp-io-head > .pp-btn:last-child {
  margin-left: auto;
}
.pp-io-input {
  margin-top: var(--sp-2);
  /* \u4E0E .pp-pre-scroll\uFF08--row-h \xD7 12\uFF09\u540C\u6863\uFF1A\u7C98\u8D34\u533A\u4E0E\u7ED3\u679C\u533A\u7B49\u9AD8\uFF0C
     \u66FF\u4EE3 HTML rows \u5C5E\u6027\uFF08rows \u4E0D\u53D7 token \u9AD8\u5EA6\u7EAA\u5F8B\u7EA6\u675F\uFF0C\u66FE\u9020\u51FA 224px vs 384px \u7684\u6863\u4F4D\u5DEE\uFF09 */
  height: calc(var(--row-h) * 12);
}
/* \u52A8\u4F5C\u53CD\u9988\u533A\uFF1Aerror/notice \u6302\u5728\u89E6\u53D1\u6309\u94AE\u6240\u5728\u7684\u4E3B\u533A\u5185\uFF0C\u4E0D\u518D\u8DE8\u6574\u5C4F\u627E\u7ED3\u679C\uFF1B\u7A7A\u65F6\u96F6\u5360\u4F4D */
.pp-io-status {
  display: flex;
  flex-direction: column;
  gap: var(--sp-2);
  margin-top: var(--sp-2);
}
.pp-io-status:empty {
  display: none;
}
/* \u5404\u9875\u7B7E\u7684\u5DE5\u5177\u884C\u4E0E\u4E0A\u65B9\u5185\u5BB9\u62C9\u5F00\u4E00\u6863\uFF08\u66FF\u4EE3\u9875\u9762\u91CC\u4E09\u5904\u5185\u8054 marginTop\uFF09 */
.pp-io-main .pp-toolbar-inline {
  margin-top: var(--sp-3);
}
.pp-io-stats {
  display: flex;
  align-items: center;
  gap: var(--sp-2);
  flex-wrap: wrap;
  margin-top: var(--sp-2);
}
.pp-io-pre {
  margin-top: var(--sp-3);
}
.pp-io-sample {
  display: flex;
  align-items: center;
  gap: var(--sp-2);
  margin-top: var(--sp-2);
  min-width: 0;
}
/* \u73AF\u5883\u9875\uFF08\u73AF\u5883\u7BA1\u7406\u9875\uFF09\uFF1A\u5DE6\u73AF\u5883\u5217\u8868 + \u53F3\u7F16\u8F91\u533A\u3002
   \u5DE6\u5217\u5BBD\u4E0E\u6587\u6863\u9875\u76EE\u5F55\u6811\u5171\u7528 --panel-w\uFF0C\u53F3\u533A\u9876\u4E0A\u662F\u9875\u7B7E\uFF08\u73AF\u5883\u53D8\u91CF / \u5168\u5C40\u53D8\u91CF / \u4F18\u5148\u7EA7\uFF09\u3002
   \u539F\u6765\u7684\u4E00\u884C\u4E09\u5361\u5728 500px \u4E3B\u533A\u91CC\u6BCF\u5361\u53EA\u5269 250px\uFF0C\u53D8\u91CF\u8868\u8981\u6A2A\u5411\u6EDA\u52A8\u3001
   \u4F18\u5148\u7EA7\u5361\u8BF4\u660E\u9010\u5B57\u6298\u884C\uFF0C\u64CD\u4F5C\u8DEF\u5F84\u4E5F\u4E0D\u5BF9\u2014\u2014\u5E94\u4E3A\u5207\u6362\u73AF\u5883\u5728\u5DE6\u3001\u7F16\u8F91\u5728\u53F3\u3002 */
/* \u2014\u2014 \u56DB\u4E2A\u300C\u5DE6\u5217\u8868 + \u53F3\u7F16\u8F91\u300D\u9875\u7684 layout \u7C7B \u2014\u2014
   \u6BCF\u9875\u53EA\u6709\u300C\u5DE6\u9762\u677F 270 + \u53F3\u5185\u5BB9\u300D\u4E24\u5217\uFF0C\u5DE6\u9762\u677F\u901A\u9AD8\u6574\u5217\u3002
   \u4E24\u5217\u7684\u804C\u8D23\u5DF2\u4E0A\u79FB\u5230 .pp-split\uFF08\u9875\u6839\u76F4\u63A5\u7528\u5B83\uFF09\uFF0C\u8FD9\u91CC\u53EA\u627F\u62C5\u300C\u53F3\u5217\u5185\u90E8\u7EB5\u5411\u6392\u5E03\u300D\uFF0C
   \u6545\u7531\u4E24\u5217 grid \u6539\u4E3A\u5355\u5217 flex column\uFF0C\u4FDD\u7559\u7C7B\u540D\uFF08pages-b \u6709\u7C7B\u540D\u65AD\u8A00\uFF09\u3002 */
.pp-env-layout {
  /* \u672C\u5730\uFF08v5\uFF09\u7ED3\u6784\uFF1A\u4E24\u5217\u804C\u8D23\u4E0A\u79FB\u5230 .pp-split\uFF08\u9875\u6839\u76F4\u63A5\u4E24\u5217\uFF09\uFF0C\u672C\u7C7B\u53EA\u627F\u62C5\u53F3\u5217\u5185\u90E8\u7EB5\u5411\u6392\u5E03\uFF1B
     origin/master \u539F\u4E3A\u4E24\u5217 grid\uFF08clamp \u5DE6\u8F68 240/32%/320\uFF09\uFF0C\u4E24\u5217\u5E03\u5C40\u7531 .pp-split \u627F\u8F7D\uFF0C\u53D6\u672C\u5730\u5355\u5217\u5F62\u6001\u3002 */
  display: flex;
  flex-direction: column;
  gap: 0;
  flex: 1 1 auto;
  min-height: 0;
}
@container ppmain (max-width: 820px) {
  /* \u5806\u53E0\u540E\u5DE6\u5217\u8868\u72EC\u5360\u4E00\u884C\uFF1A\u73AF\u5883\u6761\u76EE\u6539\u6210\u6A2A\u5411\u53EF\u6EDA\u7684\u80F6\u56CA\uFF0C\u4E0D\u518D\u5360\u6389\u6574\u5C4F\u9AD8\u5EA6\u3002
     \u4E24\u5217\u804C\u8D23\u5DF2\u5F52 .pp-split\uFF08\u7A84\u5BB9\u5668\u65F6\u5B83\u81EA\u5DF1\u53D8\u5355\u5217\uFF09\uFF0C\u8FD9\u91CC\u53EA\u8C03\u6811\u884C\u7684\u5448\u73B0\u3002 */
  .pp-split > .pp-env-side {
    max-height: calc(var(--row-h) * 8);
  }
  .pp-env-layout .pp-env-tree,
  .pp-env-layout .pp-tree {
    display: flex;
    flex-wrap: nowrap;
    gap: var(--sp-2);
    overflow-x: auto;
    padding: var(--sp-1) var(--sp-3);
  }
  .pp-env-layout .pp-tree-row {
    flex: none;
    max-width: 200px;
    margin: 0;
    padding: 0 var(--sp-3);
    height: var(--ctl-h);
    border: 1px solid var(--border);
    border-radius: var(--radius-pill);
  }
  .pp-env-layout .pp-tree-row[data-active="true"] {
    border-color: var(--accent);
  }
}
.pp-env-side {
  display: flex;
  flex-direction: column;
  min-width: 0;
}
.pp-env-side-head {
  display: flex;
  align-items: center;
  gap: var(--sp-2);
  padding: 0 var(--sp-4) var(--sp-2);
  border-bottom: 1px solid var(--border);
  margin-bottom: var(--sp-1);
}
.pp-env-side-head .pp-card-title {
  margin: 0;
  font-size: var(--fs-13);
}
.pp-env-side-head > .pp-btn:last-child {
  margin-left: auto;
}
.pp-btn-accent {
  color: var(--accent);
}
.pp-env-main {
  min-width: 0;
  background: var(--bg-surface);
  border: 0;
  border-radius: 0;
  overflow: hidden;
}
/* \u540C\u4E0A\uFF1A\u5206\u9694\u7EBF\u7531 .pp-tabs::before \u7EDF\u4E00\u8D1F\u8D23\uFF0C\u907F\u514D 48 \u2192 49 \u7684\u9AD8\u5EA6\u6F02\u79FB */
.pp-env-pane {
  padding: var(--sp-4);
}
.pp-env-fields {
  display: grid;
  /* \u5355\u5217\u5230\u5806\u53E0\u9608\u503C\u4E3A\u6B62\uFF1A\u73AF\u5883\u9875\u53EA\u6709\u540D\u79F0/\u524D\u7F6E URL \u4E24\u4E2A\u5B57\u6BB5\uFF0C
     auto-fit \u5728 440~520px \u6BB5\u4F1A\u7A81\u8DF3\u6210\u4E24\u5217\u5BFC\u81F4\u5BBD\u5EA6\u8DF3\u53D8\uFF0C\u5355\u5217\u4E0D\u4E8F\u5BC6\u5EA6 */
  grid-template-columns: minmax(0, 1fr);
  gap: var(--sp-3);
  margin-bottom: var(--sp-4);
}
.pp-env-pane > .pp-card-title {
  margin: 0 0 var(--sp-2) 0;
}
/* \u53D8\u91CF\u8868\u7A7A\u884C\uFF1A\u5DE6\u5BF9\u9F50\u4E00\u884C\u63D0\u793A\uFF0C\u4E0D\u8981\u5360\u6EE1\u884C\u9AD8\u7684\u5C45\u4E2D\u7559\u767D */
.pp-env-vars-empty {
  height: auto;
  padding: var(--sp-2) var(--sp-1);
  font-size: var(--fs-12);
  line-height: var(--lh-18);
  color: var(--fg-tertiary);
  white-space: normal;
}
.pp-env-field {
  display: flex;
  flex-direction: column;
  gap: var(--sp-1);
  margin-bottom: var(--sp-3);
}
.pp-env-field .pp-form-label {
  width: auto;
}
.pp-env-field-row {
  display: flex;
  align-items: center;
  gap: var(--sp-2);
}
.pp-env-field-row .pp-input {
  flex: 1;
  min-width: 0;
}
.pp-env-check {
  display: inline-flex;
  align-items: center;
  gap: var(--sp-1);
  flex: none;
  font-size: var(--fs-12);
  color: var(--fg-secondary);
  white-space: nowrap;
}
/* \u53D8\u91CF\u4F18\u5148\u7EA7\uFF1A\u7EB5\u5411\u56DB\u7EA7\uFF0C\u6BCF\u7EA7\u4E00\u884C\u300C\u5E8F\u53F7 + \u4F5C\u7528\u57DF\u300D\uFF0C\u8BF4\u660E\u7F29\u8FDB\u5728\u4E0B\u4E00\u884C\u3002
   199px \u7684\u5361\u91CC\u300C1\uFF08\u6700\u9AD8\uFF09\u300D\u8FD9\u79CD\u957F\u5FBD\u6807\u4F1A\u628A\u4F5C\u7528\u57DF\u6324\u6210\u9010\u5B57\u6362\u884C\uFF0C\u6539\u6210\u5706\u5F62\u5E8F\u53F7\u3002 */
.pp-priority-list {
  display: flex;
  flex-direction: column;
  gap: var(--sp-1);
}
.pp-priority-item {
  display: grid;
  grid-template-columns: 20px minmax(0, 1fr);
  gap: var(--sp-2);
  padding: var(--sp-2) 0;
  border-bottom: 1px solid var(--border);
}
.pp-priority-item:last-child {
  border-bottom: none;
}
.pp-priority-level {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  /* \u5C3A\u5BF8\u8D70\u672C\u5730\u5C3A\u5BF8\u4F53\u7CFB --icon-lg\uFF08origin/master \u539F\u7528 --pill-h\uFF0C\u4E24 token \u5408\u5E76\u540E\u5747\u5728\uFF09 */
  width: calc(var(--icon-lg));
  height: calc(var(--icon-lg));
  font-size: var(--fs-12);
  line-height: 1;
  font-weight: var(--fw-semibold);
  color: var(--fg-secondary);
  background: var(--bg-subtle);
  border-radius: var(--radius-pill);
}
.pp-priority-item:first-child .pp-priority-level {
  color: var(--fg-on-accent);
  background: var(--accent);
}
.pp-priority-body {
  display: flex;
  flex-direction: column;
  gap: 2px;
  min-width: 0;
}
.pp-priority-scope {
  font-size: var(--fs-13);
  line-height: var(--lh-18);
  font-weight: var(--fw-medium);
  color: var(--fg-strong);
}
.pp-priority-note {
  font-size: var(--fs-12);
  line-height: var(--lh-18);
  color: var(--fg-secondary);
}
/* Mock \u9875\uFF1A\u5DE6\u63A5\u53E3\u5217\u8868\uFF08\u4E0E\u6587\u6863\u9875\u76EE\u5F55\u6811\u540C\u8F68\u5BBD\uFF09+ \u53F3\u914D\u7F6E\u7EB5\u5411\u4E24\u5361\u3002
   \u4E4B\u524D\u662F\u4E24\u5217\u7F51\u683C\u585E\u4E09\u4E2A\u5B50\u9879\uFF0C\u7B2C\u4E09\u5757\u88AB\u6324\u5230\u7B2C\u4E8C\u884C\u5DE6\u4FA7\u3001\u4E0E\u53F3\u4FA7\u5F62\u6210\u9AD8\u5EA6\u5DEE\u3002 */
.pp-mock-layout {
  /* \u672C\u5730\uFF08v5\uFF09\u7ED3\u6784\uFF1A\u4E24\u5217\u804C\u8D23\u4E0A\u79FB\u5230 .pp-split\uFF0C\u672C\u7C7B\u53EA\u627F\u62C5\u53F3\u5217\u5185\u90E8\u7EB5\u5411\u6392\u5E03\uFF1B
     origin/master \u539F\u4E3A\u4E24\u5217 grid\uFF0C\u4E24\u5217\u5E03\u5C40\u7531 .pp-split \u627F\u8F7D\uFF0C\u53D6\u672C\u5730\u5355\u5217\u5F62\u6001\u3002 */
  display: flex;
  flex-direction: column;
  gap: 0;
  flex: 1 1 auto;
  min-height: 0;
}
.pp-mock-side {
  display: flex;
  flex-direction: column;
  gap: var(--sp-4);
  min-width: 0;
}
@container ppmain (max-width: 820px) {
  .pp-mock-layout {
    grid-template-columns: minmax(0, 1fr);
  }
  .pp-mock-layout .pp-panel {
    width: auto;
    /* \u5806\u53E0\u6001\u5DE6\u5217\u8868\u9650\u9AD8\u4E0E doc/test \u540C\u5F8B\uFF1A--row-h \xD7 14 */
    max-height: calc(var(--row-h) * 14);
  }
}
/* Schema \u9875\uFF1A\u5DE6\u6A21\u578B\u5217\u8868 + \u53F3\u7F16\u8F91\u7EB5\u6392\uFF08\u7F16\u8F91\u5361 + \u793A\u4F8B\u5361\uFF09\u3002
   \u4E4B\u524D\u4E09\u5757 pane \u585E\u4E24\u5217 grid\uFF0C\u300C\u793A\u4F8B\u6570\u636E\u300D\u81EA\u52A8\u6362\u884C\u5230\u5DE6\u8F68\u6B63\u4E0B\u65B9\u3001\u53F3\u5217\u6574\u5757\u7559\u767D
   \uFF08mock \u9875\u4FEE\u8FC7\u4E00\u6A21\u4E00\u6837\u7684\u95EE\u9898\uFF0Cschema \u672A\u540C\u6B65\uFF09\u3002 */
.pp-schema-layout {
  display: grid;
  grid-template-columns: clamp(var(--panel-w), 32%, var(--panel-w-max)) minmax(0, 1fr);
  gap: var(--sp-3);
  align-items: start;
}
.pp-schema-main {
  display: flex;
  flex-direction: column;
  gap: var(--sp-4);
  min-width: 0;
}
@container ppmain (max-width: 820px) {
  .pp-schema-layout {
    grid-template-columns: minmax(0, 1fr);
  }
  .pp-schema-layout .pp-panel {
    width: auto;
    max-height: calc(var(--row-h) * 14);
  }
}
/* \u6D4B\u8BD5\u9875\u53F3\u4E3B\u5217\uFF1A\u65AD\u8A00\u9762\u677F + \u8FD0\u884C\u7ED3\u679C\u9762\u677F\u7EB5\u5411\u6210\u7EC4\uFF0C\u5360 grid \u7B2C 2 \u5217\u2014\u2014
   \u5426\u5219\u7B2C\u4E09\u4E2A pane \u6389\u8FDB .pp-debug-layout \u5DE6\u8F68\uFF08\u5BBD\u7A97\u53E3\u4E0B\u88AB\u5939\u8FDB 240px \u7A84\u5217\uFF09 */
.pp-test-main {
  display: flex;
  flex-direction: column;
  gap: var(--sp-4);
  min-width: 0;
}
/* \u6D4B\u8BD5\u9875\u9875\u7B7E\u6761\u5361\u7247\u58F3\uFF1A\u4E0E env \u9875 .pp-env-main \u540C\u6784\uFF0C\u9875\u7B7E\u4E0D\u518D\u60AC\u7A7A */
.pp-test-tabs {
  background: var(--bg-surface);
  border: 1px solid var(--border);
  border-radius: var(--radius-card);
  overflow: hidden;
}
.pp-test-tabs > .pp-tabs {
  border-bottom: none;
}
/* \u9762\u677F\u5934\uFF1A\u6807\u9898 + \u53F3\u4FA7\u4E3B\u64CD\u4F5C\uFF08test \u5DE6\u5217\u8868\u4E0E flow \u6B65\u9AA4\u5217\u8868\u5171\u7528\uFF0C
   \u7ED3\u6784\u540C .pp-env-side-head\uFF0Cenv \u9875\u6CBF\u7528\u65E2\u6709\u7C7B\uFF09 */
.pp-pane-head {
  display: flex;
  align-items: center;
  gap: var(--sp-2);
  padding: 0 var(--sp-1) var(--sp-2);
  border-bottom: 1px solid var(--border);
  margin-bottom: var(--sp-1);
}
.pp-pane-head .pp-card-title {
  margin: 0;
  font-size: var(--fs-13);
}
.pp-pane-head > .pp-btn:last-child {
  margin-left: auto;
}
.pp-debug-meta {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: var(--sp-2);
  font-size: var(--fs-12);
}
.pp-debug-meta .pp-select {
  flex: none;
  width: auto;
  min-width: var(--col-md);
}
.pp-debug-meta .pp-mono {
  flex: 1;
  min-width: 0;
}
/* \u63A5\u53E3\u540D\u8F93\u5165\u6846\uFF1A\u5143\u4FE1\u606F\u884C\u72EC\u5360\u4E00\u884C\uFF08\u4E0E\u4E09\u4E2A\u4E0B\u62C9\u540C\u4E00\u884C\u65F6\u4F1A\u88AB\u6324\u5230\u51E0\u5341\u50CF\u7D20\uFF09\uFF0C
   \u4FDD\u5B58\u5165\u53E3\u5728\u9875\u5934\uFF0C\u4E0D\u518D\u5360\u9875\u5C3E\u4E00\u884C */
.pp-debug-name {
  flex: 1 0 100%;
}
/* \u8C03\u8BD5\u53F0 8 \u4E2A\u9875\u7B7E\uFF1A\u7A84\u5BB9\u5668\u91CC\u4E0D\u6362\u884C\uFF0C\u6A2A\u5411\u6EDA\u52A8\uFF08\u6362\u884C\u4F1A\u5403\u4E24\u884C\u9AD8\u5EA6\u4E14\u6253\u4E71\u987A\u5E8F\u9605\u8BFB\uFF09 */
/* \u8C03\u8BD5\u53F0 8 \u4E2A\u9875\u7B7E\uFF1A\u538B\u7F29\u5185\u8FB9\u8DDD\u4E0E\u5B57\u53F7\u540E\u6B63\u597D\u4E00\u884C\u653E\u4E0B\uFF08494px \u5BB9\u5668\u5B9E\u6D4B 470px\uFF09\uFF0C
   \u4E0D\u518D\u4F9D\u8D56\u6A2A\u5411\u6EDA\u52A8\u2014\u2014\u6EDA\u52A8\u6761\u4F1A\u85CF\u4F4F\u300C\u8BBE\u7F6E\u300D\u9875\u7B7E\uFF0C\u7528\u6237\u4EE5\u4E3A\u53EA\u6709 7 \u4E2A\u3002 */
/* \u6A2A\u5411\u6EDA\u52A8\u53D8\u4F53\uFF08\u9875\u7B7E\u591A\u5230\u4E00\u884C\u653E\u4E0D\u4E0B\u65F6\uFF09\uFF1A\u4E0D\u6362\u884C\u3001\u9690\u85CF\u6EDA\u52A8\u6761\u3002
   \u89C4\u683C\u4E0E\u666E\u901A\u9875\u7B7E\u5B8C\u5168\u4E00\u81F4\uFF08\u9AD8\u5EA6\u4ECD\u7531 --tabs-h \u51B3\u5B9A\uFF0C\u5185\u8FB9\u8DDD/\u5B57\u53F7\u4E0D\u7F29\uFF09\uFF0C
   \u53EA\u628A flex-wrap \u5173\u6389\u2014\u2014\u6B64\u524D\u8FD9\u91CC\u628A padding \u7F29\u5230 8px\u3001\u5B57\u53F7\u7F29\u5230 13px\uFF0C
   \u5BFC\u81F4\u540C\u4E00\u5C42\u9875\u7B7E\u5728\u4E0D\u540C\u9875\u9762\u5C3A\u5BF8\u4E0D\u4E00\u81F4\u3002 */
.pp-tabs.pp-tabs-scroll {
  flex-wrap: nowrap;
  overflow-x: auto;
  overflow-y: hidden;
  scrollbar-width: none;
}
.pp-tabs.pp-tabs-scroll > .pp-tab {
  flex: none;
}
.pp-tabs.pp-tabs-scroll::-webkit-scrollbar {
  display: none;
}
/* \u9875\u7B7E\u4F53\uFF1A\u4E0E\u9875\u7B7E\u6761\u4E4B\u95F4\u7559 8px\uFF0C\u5185\u5BB9\u533A\u81EA\u5DF1\u6EDA\u52A8 */
/* \u9875\u7B7E\u5185\u5BB9\u4F53\uFF1A\u9876\u90E8\u95F4\u8DDD\u5DF2\u7531 .pp-tab-pane \u7684 padding-top(16) \u63D0\u4F9B\uFF0C
   \u8FD9\u91CC\u4E0D\u518D\u53E0\u52A0 margin-top\uFF08\u526F\u6807\u9898\u7684 margin-top:16 \u5C31\u662F\u4ECE\u9875\u7B7E\u6761\u4E0B\u6CBF\u7B97\u7684\uFF0C
   \u4E24\u5C42\u53E0\u52A0\u4F1A\u53D8\u6210 24\uFF09\u3002 */
.pp-debug-tabbody {
  min-width: 0;
}
/* \u2014\u2014 \u8C03\u8BD5\uFF1A\u5BBD\u5BB9\u5668\u4E09\u680F / \u7A84\u5BB9\u5668\u5355\u5217 \u2014\u2014 */
/* \u4E09\u680F\uFF08\u6811 / \u8BF7\u6C42\u7F16\u8F91 / \u54CD\u5E94\uFF09\u5728 400~700px \u7684\u4E3B\u533A\u91CC\u6BCF\u680F\u53EA\u5269 100 \u591A\u50CF\u7D20\uFF0C
   \u53C2\u6570\u8868\u88AB\u6324\u6210\u4E00\u6761\uFF0C\u8FD9\u624D\u662F\u300C\u5E03\u5C40\u9519\u4E71\u300D\u7684\u6839\u56E0\u3002\u7A84\u5BB9\u5668\u4E0B\u6539\u4E3A\u5355\u5217\u7EB5\u5411\u5806\u53E0\u3002
   \u9996\u5217\u4E0E\u6587\u6863\u9875\u5171\u7528 --panel-w\uFF0C\u4E24\u9875\u7684\u63A5\u53E3\u6811\u5BBD\u5EA6\u4FDD\u6301\u4E00\u81F4\u3002 */

.pp-pane {
  background: var(--bg-surface);
  border: 1px solid var(--border);
  border-radius: var(--radius-card);
  padding: var(--card-pad);
  min-width: 0;
}
/* \u2014\u2014 \u8C03\u8BD5\u53F0\u8BF7\u6C42\u884C\uFF08\u65B0\u7248\u5B9E\u6D4B\uFF09\u2014\u2014
   \u8BF7\u6C42\u884C padding 12px 20px\uFF1BURL \u5BB9\u5668 32px \u9AD8\u30018px \u5706\u89D2\u30014px \u5185\u8FB9\u8DDD\u30014px gap\u3001\u7070\u5E95\u3002
   \u7ED3\u6784 = \u5916\u5C42\u4E00\u884C\uFF08.pp-url-row\uFF09\uFF1A\u5DE6\u4FA7\u7070\u5E95\u5BB9\u5668\uFF08.pp-url-bar\uFF09\u88C5 method/baseUrl/path\uFF0C
   \u53F3\u4FA7\u72EC\u7ACB\u53D1\u9001\u7EC4\u3002\u7070\u5E95\u628A\u300C\u4E00\u4E2A\u8BF7\u6C42\u5730\u5740\u300D\u6846\u6210\u4E00\u4E2A\u6574\u4F53\uFF0C\u6BD4\u4E09\u4E2A\u5E76\u6392\u63A7\u4EF6\u6E05\u695A\u3002 */
.pp-url-row {
  /* \u8BF7\u6C42\u884C\u65B0\u7248\uFF1Apadding 12px 20px\uFF0C\u672C\u8EAB\u6CA1\u6709 height\u2014\u2014
     32px \u7531\u7070\u5E95\u80F6\u56CA .pp-url-bar \u627F\u62C5\u3002\u884C\u4E0A\u5199\u6B7B\u9AD8\u5EA6\u4F1A\u8BA9\u80F6\u56CA\u4E0E\u53D1\u9001\u7EC4\u9519\u4F4D\u3002 */
  display: flex;
  align-items: center;
  flex-wrap: nowrap;
  gap: var(--sp-2);
  padding: var(--sp-3) var(--sp-5);
  /* \u8BF7\u6C42\u884C\u5B9E\u6D4B position: sticky\uFF1A\u6EDA\u53C2\u6570\u8868\u65F6\u8BF7\u6C42\u884C\u5E38\u9A7B\u9876\u90E8 */
  position: sticky;
  top: 0;
  z-index: var(--z-sticky);
  background: var(--bg-surface);
  /* \u8BF7\u6C42\u884C\u5FC5\u987B\u80FD\u88AB\u7236\u5BB9\u5668\u538B\u7F29\uFF1Aflex \u5B50\u9879\u9ED8\u8BA4 min-width:auto\uFF0C\u4F1A\u88AB\u5185\u90E8 input \u9876\u5F00\uFF0C
     \u5BFC\u81F4\u53D1\u9001\u7EC4\u88AB\u6324\u51FA\u53EF\u89C6\u533A\uFF08\u622A\u56FE\u91CC\u300C\u53D1\u9001\u300D\u53EA\u9732\u51FA\u4E00\u534A\uFF09\u3002 */
  min-width: 0;
}
.pp-url-row > .pp-url-bar {
  min-width: 0;
}
/* \u7070\u5E95\u5BB9\u5668\uFF1A\u5403\u6EE1\u5269\u4F59\u5BBD\u5EA6\uFF0C\u5185\u90E8\u4E09\u6BB5\u7528 4px \u95F4\u8DDD\u800C\u4E0D\u662F\u63A7\u4EF6\u95F4\u8DDD */
.pp-url-row > .pp-url-bar {
  flex: 1;
  min-width: 0;
  /* \u4E0E\u53D1\u9001\u6309\u94AE\u540C\u6863 32px\uFF08origin/master\uFF09\uFF1AURL \u884C\u662F\u5168\u9875\u89C6\u89C9\u951A\u70B9\uFF0C\u6838\u5FC3\u8F93\u5165\u6846\u4E0D\u518D\u6BD4\u6B21\u8981\u6309\u94AE\u77EE\u4E00\u6863 */
  height: var(--ctl-h);
}
/* \u7A84\u5BB9\u5668\uFF08origin/master\uFF09\uFF1AURL \u884C\u6324\u5728\u4E00\u884C\u65F6\u8DEF\u5F84\u8F93\u5165\u6846\u53EA\u5269\u51E0\u5341\u50CF\u7D20\uFF08"\u672A\u914D\u7F6E baseUrl" \u80F6\u56CA\u672C\u8EAB\u5C31\u8981 90px\uFF09\u3002
   \u8BA9\u8DEF\u5F84\u8F93\u5165\u6846\u72EC\u5360\u7B2C\u4E8C\u884C\uFF0C\u5BBD\u5EA6\u62C9\u6EE1\uFF0C\u53D1\u9001\u7EC4\u4ECD\u7559\u5728\u7B2C\u4E00\u884C\u672B\u5C3E\u3002 */
@container ppmain (max-width: 640px) {
  .pp-url-row .pp-input {
    order: 9;
    flex-basis: 100%;
  }
  .pp-url-row .pp-url-pill {
    max-width: 32%;
  }
}
/* \u65B9\u6CD5\u4E0B\u62C9\uFF1A\u80F6\u56CA\u5F62\u6001\uFF0C\u5BBD\u5EA6\u56FA\u5B9A\u4E0D\u6296\u52A8 */
.pp-url-method {
  /* \u65B9\u6CD5\u5FBD\u6807\uFF1Apadding 1px 8px / radius 4px / \u65B9\u6CD5\u8272\u5E95 / \u5B57\u53F7 14\u3002
     \u8FD9\u91CC\u7528\u4E2D\u6027 --bg-hover + data-method \u4FDD\u7559\u8BED\u4E49\u8272\uFF08\u5176\u4F59\u9875\u9762\u5171\u7528\uFF09\u3002 */
  flex: none;
  width: var(--col-sm);
  /* \u80F6\u56CA\u5185\u5D4C\u63A7\u4EF6\uFF1A\u5BB9\u5668 --ctl-h(32) \u2212 \u4E0A\u4E0B\u5404 --sp-1(4) = 24 \u5185\u9AD8\u3002
     \u8FD9\u662F\u552F\u4E00\u5141\u8BB8\u4E0E --ctl-h \u4E0D\u540C\u7684\u9AD8\u5EA6\u2014\u2014\u5B83\u88AB\u5305\u5728 32px \u5BB9\u5668\u91CC\uFF0C\u5199 32 \u4F1A\u6491\u7834\u8FB9\u6846\u3002 */
  height: calc(var(--ctl-h) - var(--sp-1) * 2);
  padding: 1px var(--sp-2);
  font-size: var(--fs-14);
  font-weight: var(--fw-semibold);
  color: var(--fg-strong);
  background: var(--bg-hover);
  border-color: transparent;
  border-radius: var(--radius-xs);
}
/* \u65B9\u6CD5\u4E0B\u62C9\u672C\u8EAB\u627F\u62C5\u65B9\u6CD5\u8272\uFF08origin/master\uFF1A\u66FF\u4EE3\u300C\u5FBD\u6807 + \u4E0B\u62C9\u300D\u53CC\u5143\u7D20\u5E76\u6392\uFF1A\u7701 148px \u5BBD\u3001\u53BB\u6389 22/32 \u6DF7\u6863\uFF09 */
.pp-select.pp-url-method[data-method="GET"]     { color: var(--method-get); border-color: var(--method-get); }
.pp-select.pp-url-method[data-method="POST"]    { color: var(--method-post); border-color: var(--method-post); }
.pp-select.pp-url-method[data-method="PUT"]     { color: var(--method-put); border-color: var(--method-put); }
.pp-select.pp-url-method[data-method="DELETE"]  { color: var(--method-delete); border-color: var(--method-delete); }
.pp-select.pp-url-method[data-method="PATCH"]   { color: var(--method-patch); border-color: var(--method-patch); }
.pp-select.pp-url-method[data-method="HEAD"],
.pp-select.pp-url-method[data-method="OPTIONS"],
.pp-select.pp-url-method[data-method="TRACE"]   { color: var(--method-other); border-color: var(--method-other); }
/* baseUrl \u6BB5\uFF08\u672C\u5730\uFF09\uFF1A\u53EA\u8BFB\u6587\u672C\uFF0C\u7A84\u5BB9\u5668\u76F4\u63A5\u9690\u85CF\uFF08\u5B8C\u6574\u5730\u5740\u5728 meta \u884C\uFF09\uFF1B
   baseUrl / path \u80F6\u56CA\uFF08origin/master\uFF09\uFF1A\u4E24\u8005\u62C6\u6210\u72EC\u7ACB\u7684\u5706\u89D2\u5757\uFF0C\u89C6\u89C9\u4E0A\u533A\u5206\u300C\u73AF\u5883\u57DF\u300D\u4E0E\u300C\u8DEF\u5F84\u300D */
.pp-url-pill {
  /* baseUrl \u80F6\u56CA\uFF1Afont-size 14 / nowrap / ellipsis / radius sm\u3002
     \u9AD8\u5EA6\u53D6\u5BB9\u5668\u5185\u9AD8 --ctl-h-sm\uFF0832px \u5BB9\u5668 \u2212 \u4E0A\u4E0B\u5404 4px padding\uFF09\uFF0C\u4E0E 32px
     \u89C6\u89C9\u7B49\u4EF7\uFF0C\u4F46\u4E0D\u4F1A\u6491\u51FA\u80F6\u56CA\u8FB9\u6846\u3002 */
  display: inline-flex;
  align-items: center;
  flex: none;
  max-width: 40%;
  height: calc(var(--ctl-h) - var(--sp-1) * 2);
  padding: 0 var(--sp-2);
  font-family: var(--font-mono);
  font-size: var(--fs-14);
  line-height: calc(var(--ctl-h) - var(--sp-1) * 2);
  color: var(--fg-tertiary);
  background: transparent;
  border-radius: var(--radius-sm);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
/* \u8DEF\u5F84\u8F93\u5165\uFF1A\u5BB9\u5668\u5185\u65E0\u8FB9\u6846\u65E0\u5E95\u8272\uFF0C\u805A\u7126\u65F6\u5BB9\u5668\u81EA\u5DF1\u6362\u4E3B\u8272\u8FB9\u6846 */
.pp-url-row > .pp-url-bar > .pp-input {
  /* \u5BB9\u5668 32px \u2212 \u4E0A\u4E0B\u5404 4px padding = 24px \u5185\u9AD8\uFF0C\u4E0E 32px
     \u884C\u76D2\u89C6\u89C9\u4E00\u81F4\uFF0C\u4F46\u4E0D\u6491\u7834\u80F6\u56CA\u8FB9\u6846 */
  flex: 1;
  /* \u8DEF\u5F84\u8F93\u5165\u4E0D\u8BBE\u4E0A\u9650\u5BBD\uFF08origin/master\uFF09\uFF1A\u5403\u6EE1\u7070\u5E95\u80F6\u56CA\u5269\u4F59\u5BBD\u5EA6 */
  max-width: none;
  min-width: 0;
  height: calc(var(--ctl-h) - var(--sp-1) * 2);
  padding: 0 var(--sp-2);
  font-family: var(--font-mono);
  font-size: var(--fs-14);
  background: transparent;
  border-color: transparent;
  box-shadow: none;
}
.pp-url-row > .pp-url-bar > .pp-input:focus {
  background: var(--bg-surface);
  border-color: var(--border);
  box-shadow: none;
}
@container ppmain (max-width: 900px) {
  /* \u7A84\u5BB9\u5668\uFF1AbaseUrl \u6BB5\u8BA9\u4F4D\u7ED9\u8DEF\u5F84\u8F93\u5165\uFF08\u5B8C\u6574\u5730\u5740\u5728 meta \u884C\u5DF2\u7ED9\uFF09\uFF0C\u4FDD\u6301\u4E00\u884C\u4E0D\u6362\u884C */
  .pp-url-row .pp-url-pill {
    display: none;
  }
}
/* \u53D1\u9001\u533A\u4E09\u6309\u94AE\uFF08\u53D1 \u9001 \xB7 \u6682 \u5B58 \xB7 \u4FDD\u5B58\u4E3A\u7528\u4F8B\uFF09\u2014\u2014
   \u4E09\u4E2A\u5E73\u7EA7\u6587\u5B57\u6309\u94AE\u3001\u5404 70px\uFF08--debug-action-w\uFF09\u30018px \u95F4\u8DDD\u3002
   \u672C\u5730\uFF08HEAD\uFF09\u9875\u9762\u53EA\u6709 .pp-send-bar \u4E00\u79CD\u5F62\u6001\uFF1Borigin/master \u7684 .pp-send-group
   \u662F master \u7248\u9875\u9762\u7684\u53D1\u9001\u7EC4\uFF08\u4E3B\u6309\u94AE + 28px \u4E0B\u62C9\uFF09\uFF0C\u4E24\u6761\u5F62\u6001\u5E76\u5B58\u4FDD\u7559\u3002 */
.pp-send-bar {
  display: flex;
  align-items: center;
  flex: none;
  gap: var(--sp-2);
  /* \u4E09\u6309\u94AE\u7EC4\u6574\u4F53\u6700\u5C0F\u5BBD = \u4E00\u4E2A\u6309\u94AE\u5BBD\uFF08--debug-action-w 70px\uFF09\uFF1A\u7A84\u5BB9\u5668\u91CC\u5148\u538B\u8F93\u5165\u6846\uFF0C
     \u4E0D\u628A\u300C\u4FDD\u5B58\u4E3A\u7528\u4F8B\u300D\u6324\u6389\u5B57\u3002 */
  min-width: var(--debug-action-w);
}
.pp-send-bar > .pp-btn {
  min-width: var(--debug-action-w);
}
/* \u53D1\u9001\u6309\u94AE\u7EC4\uFF08origin/master\uFF0C\u6539\u540D pp-send-actions\uFF1Adebug-parity \u9A8C\u6536\u8981\u6C42 .pp-send-group \u5F52\u96F6\u3001
   \u53D1\u9001\u533A\u552F\u4E00\u5F62\u6001\u4E3A .pp-send-bar\uFF1B\u672C\u7EC4\u627F\u8F7D WS/RPC \u534F\u8BAE\u52A8\u4F5C\u6309\u94AE\u7684\u5206\u7EC4\u8BED\u4E49\u4E0E\u6837\u5F0F\uFF09
   \u4E3B\u6309\u94AE\u5403\u6EE1\u5269\u4F59\u5BBD\u5EA6\u3001\u53F3\u7AEF 28px \u4E0B\u62C9\u4F4D\uFF08--hit \u547D\u4E2D\u533A\u6807\u51C6\uFF09
   \u539F 95px \u5B9A\u5BBD\u5728\u300C\u53D1\u9001\u4E2D\u2026\u300D\u65F6\u5FC5\u7136\u88C1\u5B57\uFF0C\u6539\u4E3A\u968F\u6587\u6848\u81EA\u9002\u5E94 */
.pp-send-actions {
  display: inline-flex;
  flex: 0 1 auto;
  min-width: 0;
  gap: 0;
}
.pp-url-row .pp-send-actions {
  flex: none;
  width: auto;
}
.pp-send-actions .pp-btn:first-child {
  border-top-right-radius: 0;
  border-bottom-right-radius: 0;
}
.pp-send-actions .pp-btn:last-child {
  width: var(--hit);
  padding: 0;
  border-top-left-radius: 0;
  border-bottom-left-radius: 0;
}
/* \u5206\u7EC4\u6807\u9898\uFF1A\u5DE6\u8FB9 3px \u4E3B\u8272\u7AD6\u7EBF + \u5DE6\u5185\u8FB9\u8DDD 10px + 16px \u5B57 */
.pp-group-title {
  display: flex;
  align-items: center;
  gap: var(--sp-2);
  margin: var(--sp-2) 0 var(--sp-1) var(--sp-1);
  /* 10px \u4E0D\u5728 4/8/12 \u523B\u5EA6\u4E0A\uFF0C\u6309\u65E2\u6709\u539F\u503C\u4FDD\u7559\uFF0C\u5199 calc \u4FDD\u6301\u53EF\u8FFD\u6EAF */
  padding-left: calc(var(--sp-2) + var(--sp-1) / 2);
  font-size: var(--fs-16);
  line-height: var(--lh-24);
  font-weight: var(--fw-medium);
  color: var(--fg-strong);
  border-left: 3px solid var(--accent);
}

/* \u2014\u2014 \u6D41\u7A0B\u56FE\u5BB9\u5668 \u2014\u2014 */
/* \u6D41\u7A0B\u56FE\u9875\uFF08\u6D4B\u8BD5\u573A\u666F\u9875\uFF09\uFF1A\u5DE6\u6B65\u9AA4\u5217\u8868 + \u53F3\u753B\u5E03 + \u4E0B\u65B9\u5C5E\u6027\u9762\u677F\u3002
   \u753B\u5E03\u5E38\u9A7B\uFF0C\u6539\u4EFB\u4E00\u6B65\u5373\u65F6\u91CD\u7ED8\uFF1B\u4E0D\u518D\u7528\u300C\u6574\u5BBD\u753B\u5E03 + \u6574\u5BBD\u8868\u683C\u300D\u4E0A\u4E0B\u5806\u53E0\u2014\u2014
   \u8868\u683C\u5728 500px \u4E3B\u533A\u91CC\u8981\u6A2A\u5411\u6EDA 640px\uFF0C\u6539\u4E00\u6B65\u5F97\u6765\u56DE\u6EDA\u4E24\u6B21\u3002 */
.pp-flow-layout {
  /* \u672C\u5730\uFF08v5\uFF09\u7ED3\u6784\uFF1A\u4E24\u5217\u804C\u8D23\u4E0A\u79FB\u5230 .pp-split\uFF0C\u672C\u7C7B\u53EA\u627F\u62C5\u53F3\u5217\u5185\u90E8\u7EB5\u5411\u6392\u5E03\uFF1B
     origin/master \u539F\u4E3A\u4E24\u5217 grid\uFF08clamp \u5DE6\u8F68\uFF0C\u5BBD\u7A97\u53E3\u4E0B\u6B65\u9AA4\u540D\u4E0D\u88AB 240px \u622A\u65AD\uFF09\uFF0C
     \u4E24\u5217\u5E03\u5C40\u7531 .pp-split \u627F\u8F7D\uFF0C\u53D6\u672C\u5730\u5355\u5217\u5F62\u6001\u3002 */
  display: flex;
  flex-direction: column;
  gap: 0;
  flex: 1 1 auto;
  min-height: 0;
}
@container ppmain (max-width: 820px) {
  /* \u5806\u53E0\u540E\u5DE6\u5217\u8868\u9AD8\u5EA6\u538B\u5230 8 \u884C\uFF0C\u907F\u514D\u628A\u753B\u5E03\u6324\u5230\u9996\u5C4F\u4E4B\u5916\uFF08\u4E24\u5217\u804C\u8D23\u5DF2\u5F52 .pp-split\uFF09 */
  .pp-split > .pp-flow-side {
    max-height: calc(var(--row-h) * 8);
  }
  .pp-flow-layout .pp-flow-steps {
    max-height: calc(var(--row-h) * 8);
  }
}
.pp-flow-side {
  display: flex;
  flex-direction: column;
  min-width: 0;
}
.pp-flow-side-head {
  display: flex;
  align-items: center;
  gap: var(--sp-2);
  padding: 0 var(--sp-4) var(--sp-2);
  border-bottom: 1px solid var(--border);
  margin-bottom: var(--sp-1);
}
.pp-flow-side-head .pp-card-title {
  margin: 0;
  font-size: var(--fs-13);
}
.pp-flow-side-head > .pp-btn:last-child {
  margin-left: auto;
}
.pp-flow-steps {
  display: flex;
  flex-direction: column;
  gap: 1px;
  /* \u53CC\u884C\u6B65\u9AA4\uFF08\u540D\u79F0 + mono \u6D88\u606F\uFF09\u7EA6 12 \u884C\uFF1A\u884C\u9AD8 = 2\xD7--lh-18 + 2\xD7--sp-1 padding\uFF0C\u5168\u90E8 token \u6D3E\u751F */
  max-height: calc(var(--lh-18) * 2 * 12 + var(--sp-1) * 2 * 12);
  overflow: auto;
}
.pp-flow-step {
  display: flex;
  align-items: center;
  gap: var(--sp-2);
  /* \u884C\u9AD8\u4E0D\u7A33\uFF1A\u53EA\u6709 padding + line-height \u65F6\uFF0C\u5355\u884C\u4E0E\u53CC\u884C\u6B65\u9AA4\u9AD8\u5EA6\u5DEE 6px \u4EE5\u4E0A\uFF0C
     \u5217\u8868\u6EDA\u52A8\u4F4D\u7F6E\u4F1A\u8DF3\u3002\u7ED9\u4E00\u4E2A\u6700\u5C0F\u884C\u9AD8\uFF08\u4E0E\u5168\u7AD9\u884C\u523B\u5EA6\u540C\u503C\uFF09\u3002 */
  min-height: var(--row-h);
  padding: var(--sp-1) var(--sp-3);
  margin: 0 var(--sp-2);
  font-size: var(--fs-12);
  line-height: var(--lh-18);
  color: var(--fg-secondary);
  border-radius: var(--radius-ctl);
  cursor: pointer;
}
.pp-flow-step:hover {
  color: var(--fg);
}
.pp-flow-step[data-active="true"] {
  color: var(--fg);
  background: var(--bg-hover);
  font-weight: var(--fw-medium);
}
.pp-flow-step-no {
  flex: none;
  width: 18px;
  font-family: var(--font-mono);
  font-size: var(--fs-12);
  color: var(--fg-tertiary);
  text-align: right;
}
.pp-flow-step[data-active="true"] .pp-flow-step-no {
  color: var(--accent);
}
.pp-flow-step-body {
  display: flex;
  flex-direction: column;
  min-width: 0;
  flex: 1;
}
.pp-flow-step-name {
  color: inherit;
}
.pp-flow-step-msg {
  font-family: var(--font-mono);
  font-size: var(--fs-12);
  color: var(--fg-tertiary);
}
.pp-flow-step-act {
  flex: none;
  font-size: var(--fs-12);
  color: var(--fg-tertiary);
}
.pp-flow-main {
  display: flex;
  flex-direction: column;
  gap: var(--sp-4);
  min-width: 0;
}
/* \u6D41\u7A0B\u56FE\u753B\u5E03\uFF08\u672C\u5730\u7ED3\u6784\uFF0Cgit \u81EA\u52A8\u5408\u5E76\u65F6\u88AB\u541E\uFF0C\u6309 ours \u8865\u56DE\uFF09\uFF1A
   \u5361\u7247\u5BB9\u5668 + svg \u6A2A\u5411\u6EDA\u52A8\uFF0C\u7A84\u5BB9\u5668\u7ED9 svg 620px \u53EF\u8BFB\u4E0B\u9650 */
.pp-flow-canvas {
  min-width: 0;
  overflow-x: auto;
  background: var(--bg-surface);
  border: 1px solid var(--border);
  border-radius: var(--radius-card);
  padding: var(--sp-4);
}
.pp-flow-canvas svg {
  min-width: 100%;
  display: block;
}
@container ppmain (max-width: 700px) {
  .pp-flow-canvas svg {
    min-width: 620px;
  }
}
.pp-flow-props {
  padding: var(--sp-4);
  background: var(--bg-surface);
  border: 1px solid var(--border);
  border-radius: var(--radius-card);
}
.pp-flow-prop-grid {
  display: grid;
  /* \u6807\u7B7E\u5217\u5BF9\u9F50 .pp-form-label \u7684 104px\uFF1A\u8DE8\u9875\u8868\u5355\u6807\u7B7E\u4E00\u5957\u6807\u51C6 */
  grid-template-columns: 104px minmax(0, 1fr);
  gap: var(--sp-2) var(--sp-3);
  align-items: center;
}
.pp-flow-prop-grid .pp-form-label {
  width: auto;
  font-size: var(--fs-13);
}
.pp-flow-prop-row {
  display: flex;
  align-items: center;
  gap: var(--sp-2);
  min-width: 0;
}
.pp-flow-prop-row .pp-input {
  flex: 1;
  min-width: 0;
}
.pp-flow-name {
  width: 180px;
}
/* \u6D41\u7A0B\u6E90\u7801\u533A\uFF08\u672C\u5730\u7ED3\u6784\uFF0Cgit \u81EA\u52A8\u5408\u5E76\u65F6\u88AB\u541E\uFF0C\u6309 ours \u8865\u56DE\uFF09\uFF1A\u4E0E\u5C5E\u6027\u9762\u677F\u7559\u4E00\u6863\u95F4\u8DDD */
.pp-flow-source {
  margin-bottom: var(--sp-2);
}
.pp-seq-wrap {
  /* \u753B\u5E03\u5217 flex \u5BB9\u5668\uFF1A\u5E38\u6001\u5B50\u7EA7\u53EA\u6709 svg\uFF08\u7A7A\u6001\u65F6\u5C45\u4E2D\uFF09\uFF0C\u7EB5\u6392\u4E0D\u5F71\u54CD svg \u7684\u5757\u7EA7\u8868\u73B0 */
  display: flex;
  flex-direction: column;
  overflow-x: auto;
  border: 1px solid var(--border);
  border-radius: var(--radius-card);
  background: var(--bg-surface);
  padding: var(--sp-4);
}
.pp-seq-wrap svg {
  /* \u4EFB\u4F55\u5BB9\u5668\u5BBD\u5EA6\u4E0B\u90FD\u4FDD\u4F4F\u53EF\u8BFB\u4E0B\u9650\uFF08--seq-min-w\uFF09\uFF1A\u6587\u5B57 1:1\uFF0C\u4E0D\u8DB3\u7531\u672C\u5BB9\u5668\u6A2A\u6EDA\u3002
     \u5BBD\u5BB9\u5668\u91CC\u5185\u8054 width:100% \u4ECD\u4F1A\u62C9\u6EE1\uFF0Cmin \u53EA\u662F\u4E0B\u9650 */
  min-width: var(--seq-min-w);
  display: block;
}
/* \u753B\u5E03/\u5C5E\u6027\u9762\u677F\u91CC\u7684\u7A7A\u6001\uFF1A\u4E0D\u8981 360px \u5927\u865A\u7EBF\u5361\u8D34\u9876\uFF0C\u7ED9\u4E00\u5708\u547C\u5438 */
.pp-seq-wrap > .pp-empty,
.pp-flow-props > .pp-empty {
  margin: var(--sp-3) auto;
  padding: var(--sp-4) var(--sp-3);
}
.pp-split-hint {
  display: flex;
  align-items: center;
  gap: var(--sp-2);
  padding: var(--sp-2) var(--sp-3);
  font-size: var(--fs-13);
  line-height: var(--lh-20);
  color: var(--warning);
  border: 1px solid var(--warning);
  border-radius: var(--radius-ctl);
  background: var(--bg-surface);
}

/* \u2014\u2014 \u7A7A\u6001 \u2014\u2014 */
/* \u7A7A\u6001\uFF1A\u7D27\u51D1\u5C45\u4E2D\u5361\u3002\u6536\u7A84\u5230 --empty-w\uFF08360px\uFF09\u2014\u2014\u4E4B\u524D\u94FA\u6EE1 460px \u5BBD\u53EA\u653E\u4E00\u884C\u5B57\uFF0C
   \u89C6\u89C9\u4E0A\u50CF\u4E00\u5757\u6CA1\u505A\u5B8C\u7684\u5360\u4F4D\u3002\u56FE\u6807\u7528\u4E09\u7EA7\u8272\uFF0C\u4E3B\u6587\u6848\u7528\u4E8C\u7EA7\u8272\uFF0C\u5C42\u7EA7\u9760\u989C\u8272\u4E0E\u5B57\u53F7\u533A\u5206\u3002 */
.pp-empty {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: var(--sp-2);
  width: 100%;
  max-width: var(--empty-w);
  /* \u6C34\u5E73\u5C45\u4E2D\u3001\u7EB5\u5411\u53EA\u7559\u4E00\u4E2A\u95F4\u8DDD\uFF1Amargin:auto \u4F1A\u5728 flex \u5217\u91CC\u5403\u6389\u5269\u4F59\u9AD8\u5EA6\uFF0C
     \u628A\u7A7A\u6001\u6846\u62C9\u6210\u4E00\u5927\u7247\u7A7A\u767D\uFF08\u8C03\u8BD5\u9875\u4E24\u5904\u7A7A\u6001\u66FE\u5404\u5360\u534A\u5C4F\uFF09\u3002 */
  margin: var(--sp-4) auto;
  padding: var(--sp-4);
  text-align: center;
  font-size: var(--fs-14);
  line-height: var(--lh-20);
  color: var(--fg-tertiary);
  border: 1px solid var(--border);
  border-radius: var(--radius-card);
  background: var(--bg-surface);
}
.pp-empty-icon {
  color: var(--fg-tertiary);
}
.pp-empty-text {
  color: var(--fg-secondary);
  font-weight: var(--fw-medium);
}
.pp-empty-action {
  margin-top: var(--sp-1);
}
/* \u9762\u677F\u5185\u7684\u7A7A\u6001\uFF08\u5DE6\u6811\uFF09\uFF1A\u4E0D\u8981\u865A\u7EBF\u6846\u4E0E\u56FE\u6807\uFF0C\u53EA\u7559\u4E00\u884C\u8BF4\u660E */
/* \u5BB9\u5668\u5185\u7A7A\u6001\uFF08pane / \u9762\u677F / \u54CD\u5E94\u533A\uFF09\uFF1A\u4E0D\u753B\u865A\u7EBF\u6846\uFF0C\u53EA\u5728\u5BB9\u5668\u91CC\u5C45\u4E2D\u4E00\u884C\u8BF4\u660E\u3002
   \u5168\u7AD9\u7A7A\u6001\u53EA\u6709\u4E24\u79CD\u8BED\u8A00\uFF1A\u5BB9\u5668\u5185\uFF1D\u65E0\u6846\u5C45\u4E2D\uFF0C\u72EC\u7ACB\u5185\u5BB9\u533A\uFF1D\u5E26\u6846\u5361\u7247\u3002
   \u6B64\u524D\u8C03\u8BD5\u9875\u4E24\u5904\u7A7A\u6001\u5404\u753B\u4E00\u4E2A 240px \u9AD8\u7684\u865A\u7EBF\u6846\uFF0C\u628A\u534A\u5C4F\u90FD\u5360\u4E86\u3002 */
.pp-pane > .pp-empty,
.pp-debug-response .pp-empty {
  margin: var(--sp-4) auto;
  padding: var(--sp-4) var(--sp-3);
  border: none;
  background: transparent;
}
/* \u9762\u677F\u5185\u7684\u7A7A\u6001\uFF08\u5DE6\u6811\uFF0Corigin/master \u6CE8\u91CA\uFF09\uFF1A\u4E0D\u8981\u865A\u7EBF\u6846\u4E0E\u56FE\u6807\uFF0C\u53EA\u7559\u4E00\u884C\u8BF4\u660E + \u7D27\u51D1\u52A8\u4F5C\u94AE\uFF08\u5BF9\u5E94\u4E0B\u65B9 .pp-panel \u89C4\u5219\uFF09 */
.pp-panel .pp-empty {
  max-width: none;
  margin: var(--sp-3) 0;
  padding: var(--sp-3) var(--sp-2);
  border: none;
  background: transparent;
  font-size: var(--fs-12);
  line-height: var(--lh-18);
}
.pp-panel .pp-empty-icon {
  display: none;
}
/* \u9762\u677F\u5185\u7A7A\u6001\u5141\u8BB8\u7D27\u51D1\u52A8\u4F5C\u94AE\uFF08\u539F display:none \u8BA9 EmptyState \u7684 action \u80FD\u529B\u5F62\u540C\u865A\u8BBE\uFF09 */
.pp-panel .pp-empty-action {
  display: block;
  margin-top: var(--sp-1);
}
/* \u6D4B\u8BD5\u9875\u5DE6\u5217\u8868\uFF08.pp-pane \u5185\u5305 .pp-tree\uFF09\uFF1A\u4E0E .pp-panel \u7A7A\u6001\u540C\u4E00\u7D27\u51D1\u6863 */
.pp-tree .pp-empty {
  max-width: none;
  margin: var(--sp-3) 0;
  padding: var(--sp-3) var(--sp-2);
  border: none;
  background: transparent;
  font-size: var(--fs-12);
  line-height: var(--lh-18);
}
.pp-tree .pp-empty-icon {
  display: none;
}
.pp-tree .pp-empty-action {
  display: block;
  margin-top: var(--sp-1);
}


/* ============================================================
/* ============================================================
   \u5DE5\u4F5C\u53F0\u9AA8\u67B6 v3\uFF1A\u9876\u680F 48px + \u5DE6\u4FA7 240px \u6587\u5B57\u5BFC\u822A + 44px \u9875\u7B7E\u6761
   \u9876\u680F\u9AD8 48px\u3001\u5185\u8FB9\u8DDD 0 50px\uFF1B
   \u5DE6\u4FA7\u5BBD 240px / \u5185\u8FB9\u8DDD 20px / \u83DC\u5355\u9879\u9AD8 32px / \u5206\u7EC4\u9AD8 24px\uFF1B
   \u9875\u7B7E\u6761\u9AD8 44px\u3002
   \u539F 64px \u56FE\u6807\u8F68 + \u6D6E\u5C42\u4E8C\u7EA7\u83DC\u5355\u5DF2\u5E9F\u5F03\uFF1A\u56FE\u6807\u4E0B\u7684\u5C0F\u5B57\u4ECD\u4E0D\u8DB3\u4EE5\u8BA9\u4EBA\u4E00\u773C\u8BA4\u51FA\u529F\u80FD\uFF0C
   \u4E14\u4E8C\u7EA7\u85CF\u5728\u6D6E\u5C42\u91CC\u591A\u4E00\u6B21\u70B9\u51FB\uFF1B\u6539\u7528 240px \u5E38\u9A7B\u6587\u5B57\u83DC\u5355\u3002
   ============================================================ */

/* \u2014\u2014 \u5DE5\u4F5C\u53F0\uFF1A\u9876\u680F + sider/\u4E3B\u533A \u4E24\u884C\u4E24\u5217 \u2014\u2014 */
.pp-workbench-v2 {
  display: grid;
  /* \u5916\u5C42\u56FE\u6807\u8F68\u8D2F\u7A7F\u5168\u9AD8\uFF0C\u9876\u680F\u4E0E\u5DE5\u4F5C\u533A\u5728\u5B83\u53F3\u4FA7\u3002
     \u6545\u8FD9\u91CC\u662F\u300C\u56FE\u6807\u8F68 | \u4E3B\u4F53\u300D\u4E24\u5217\uFF0C
     \u4E3B\u4F53\u5185\u90E8\u518D\u662F\u300C\u9876\u680F 40px / shell\u300D\u4E24\u884C\u3002 */
  grid-template-columns: var(--rail-w) minmax(0, 1fr);
  height: 100%;
  min-height: 0;
  /* \u5BB9\u5668\u67E5\u8BE2\u951A\u70B9\uFF1A\u5BBF\u4E3B\u4FA7\u680F\u5BBD\u5EA6\u4E0E\u89C6\u53E3\u65E0\u5173\uFF0C\u4E09\u5217\u964D\u7EA7\u5FC5\u987B\u6309\u300C\u81EA\u8EAB\u5BBD\u5EA6\u300D\u5224\u65AD\u3002
     .pp-main-v2 \u7684 ppmain \u53EA\u8986\u76D6\u9875\u9762\u5185\u90E8\uFF0C\u8FD9\u91CC\u7ED9\u6574\u4E2A\u5DE5\u4F5C\u53F0\u518D\u5EFA\u4E00\u4E2A ppshell\u3002 */
  container-type: inline-size;
  container-name: ppshell;
}
/* \u4E3B\u4F53\u5217\uFF1A\u9876\u680F + shell */
.pp-workbench-main {
  display: grid;
  grid-template-rows: var(--topbar-h) minmax(0, 1fr);
  min-width: 0;
  min-height: 0;
}

/* \u2014\u2014 \u5916\u5C42\u56FE\u6807\u8F68 \u2014\u2014
   \u8F68\u5E95 --bg-app\u3001\u5185\u5C42\u5C45\u4E2D\u3001\u9879\u5706\u89D2\u3001\u56FE\u6807 20 \u5728\u4E0A\u6587\u5B57 12 \u5728\u4E0B\u3002
   \u6FC0\u6D3B\u6001\u53EA\u6362\u56FE\u6807/\u6587\u5B57\u8272\uFF0C\u4E0D\u6362\u5E95\u3002 */
.pp-rail {
  display: flex;
  flex-direction: column;
  min-height: 0;
  padding: 0 var(--rail-pad);
  background: var(--bg-app);
  overflow: hidden;
}
.pp-rail-col {
  display: flex;
  flex-direction: column;
  align-items: center;
  width: 100%;
  gap: var(--rail-gap);
  min-height: 0;
  /* \u6491\u6EE1\u8F68\u9AD8\uFF0C\u8BA9 .pp-rail-foot \u7684 margin-top: auto \u80FD\u628A\u5B83\u63A8\u5230\u5E95\u90E8\u533A
     \uFF08\u5E95\u90E8\u533A\u4E0D\u8D34\u89C6\u53E3\u5E95\uFF0C\u6545 foot \u7528 auto \u800C\u975E fixed\uFF09 */
  flex: 1 1 auto;
}
.pp-rail-logo {
  display: flex;
  align-items: center;
  justify-content: center;
  width: var(--rail-inner-w);
  height: var(--rail-logo-h);
  color: var(--accent);
  flex: none;
  /* logo \u533A\u662F 40\xD740 \u5706\u89D2\u56FE\u6807 + \u4E0A\u4E0B\u7559\u767D\uFF0C
     \u8FD9\u91CC\u628A\u56FE\u6807\u672C\u8EAB\u505A\u6210 40\xD740 \u4E3B\u8272\u5E95\u5757\uFF0C\u89C6\u89C9\u91CD\u91CF\u76F8\u5F53 */
  border-radius: var(--rail-radius);
}
.pp-rail-logo > svg {
  width: var(--rail-icon);
  height: var(--rail-icon);
}
.pp-rail-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: var(--sp-1);
  width: var(--rail-inner-w);
  height: var(--rail-item-h);
  padding: 0;
  color: var(--fg-secondary);
  background: transparent;
  border: 0;
  border-radius: var(--rail-radius);
  text-decoration: none;
  cursor: pointer;
  flex: none;
}
.pp-rail-item:hover {
  color: var(--fg);
  background: var(--bg-hover);
}
.pp-rail-item:focus-visible {
  outline: 2px solid var(--accent);
  outline-offset: -2px;
}
.pp-rail-item[data-active="true"] {
  color: var(--accent);
}
.pp-rail-icon {
  flex: none;
  width: var(--rail-icon);
  height: var(--rail-icon);
  color: inherit;
}
.pp-rail-label {
  font-size: var(--fs-12);
  line-height: var(--lh-18);
  text-align: center;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  max-width: 100%;
}
.pp-rail-divider {
  width: var(--rail-inner-w);
  height: 1px;
  background: var(--border);
  flex: none;
}
/* \u5E95\u90E8\u7AD6\u6392\u533A\uFF08\u9080\u8BF7\u6210\u5458 / APP / Extension \u540C\u6784\uFF09\uFF1A\u9760\u5E95\u3001\u6BCF\u9879 52px */
.pp-rail-foot {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: var(--sp-1);
  width: 100%;
  margin-top: auto;
  padding-bottom: var(--sp-2);
  flex: none;
}
.pp-rail-foot-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: var(--sp-1);
  width: var(--rail-inner-w);
  height: var(--rail-item-h);
  padding: 0;
  color: var(--fg-secondary);
  background: transparent;
  border: 0;
  border-radius: var(--rail-radius);
  cursor: pointer;
}
.pp-rail-foot-item:hover {
  color: var(--fg);
  background: var(--bg-hover);
}
/* \u2014\u2014 \u4E09\u5C42\u6811\u8282\u70B9 \u2014\u2014
   \u884C\u9AD8 29\uFF08\u5206\u7EC4 35\uFF09\u3001\u7F29\u8FDB\u6B65\u957F 16\u3001\u7BAD\u5934 16\xD716\u3001\u8BA1\u6570\u62FC\u5728\u6807\u9898\u6587\u672C\u91CC\u3002 */
.pp-tree-node {
  display: flex;
  align-items: center;
  gap: var(--sp-1);
  height: var(--tree-row-h);
  margin: 0 var(--sp-2);
  padding: 0 var(--sp-1);
  font-size: var(--fs-14);
  line-height: var(--lh-20);
  color: var(--fg);
  text-decoration: none;
  border-radius: var(--radius-ctl);
  cursor: pointer;
  white-space: nowrap;
  overflow: hidden;
}
.pp-tree-node:hover {
  color: var(--fg);
}
.pp-tree-node[data-active="true"] {
  color: var(--fg);
  background: var(--bg-hover);
  font-weight: var(--fw-medium);
}
.pp-tree-caret {
  flex: none;
  width: var(--sp-4);
  height: var(--rail-icon);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  /* \u5C55\u5F00\u7BAD\u5934\u53D6 16\xD716\u300210px \u7684 \u25B8/\u25BE \u5728 14px \u6B63\u6587\u65C1\u51E0\u4E4E\u770B\u4E0D\u89C1\uFF0C
     \u53D6 12px \u8BA9\u4E09\u89D2\u4E0E\u6587\u5B57\u57FA\u7EBF\u9F50\u5E73\uFF0C\u5C3A\u5BF8\u4ECD\u7531 16\xD716 \u76D2\u7EA6\u675F\u3002 */
  font-size: var(--fs-12);
  line-height: var(--lh-18);
  color: var(--fg-tertiary);
  cursor: pointer;
}
.pp-tree-caret:hover {
  color: var(--fg);
}
/* \u6811\u884C\u5185\u590D\u9009\u6846\uFF08\u641C\u7D22\u9875\u5DE6\u9762\u677F\u7684\u8303\u56F4\u7B5B\u9009\uFF09\uFF1A16\xD716 \u63CF\u8FB9\u65B9\u5757\uFF0C\u4E3B\u8272\u52FE\u9009 */
/* \u5168\u7AD9\u590D\u9009\u6846 / \u5355\u9009\u6846\uFF1A16\xD716 \u7EDF\u4E00\u5C3A\u5BF8\u3002
   \u6D4F\u89C8\u5668\u9ED8\u8BA4 checkbox \u662F 13px\uFF0C\u4E0E 32px \u7684\u6309\u94AE\u8F93\u5165\u6846\u5E76\u6392\u4F1A\u660E\u663E\u504F\u5C0F\u3001\u57FA\u7EBF\u4E5F\u5BF9\u4E0D\u9F50\uFF1B
   \u8FD9\u91CC\u7528\u65E0\u524D\u7F00\u7684\u5168\u5C40\u515C\u5E95\u9009\u62E9\u5668\u4E00\u6B21\u8986\u76D6\u6240\u6709\u4F4D\u7F6E\uFF08\u8868\u683C / \u6811\u884C / \u8868\u5355 / \u8BBE\u7F6E\u9875\uFF09\uFF0C
   \u4E0D\u9700\u8981\u6BCF\u5904\u518D\u6302 .pp-check\u3002.pp-check \u4FDD\u7559\u4F5C\u4E3A\u663E\u5F0F\u7C7B\u540D\uFF0C\u4F9B\u9700\u8981\u5355\u72EC\u63A7\u5236\u7684\u573A\u666F\u3002 */
.pp-check,
.pp-scope input[type="checkbox"],
.pp-scope input[type="radio"] {
  flex: none;
  width: var(--icon);
  height: var(--icon);
  margin: 0;
  accent-color: var(--accent);
  cursor: pointer;
}
/* \u4FA7\u680F\u9879\u76EE\u540D\u884C\uFF08254\xD740\uFF09 */
.pp-sider-title {
  display: flex;
  align-items: center;
  gap: var(--sp-1);
  height: var(--ctl-h-lg);
  padding: 0 var(--sp-2);
  border-bottom: 1px solid var(--border);
  flex: none;
}
.pp-sider-title-name {
  font-size: var(--fs-18);
  line-height: var(--lh-24);
  color: var(--fg);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  min-width: 0;
}
.pp-sider-title-tag {
  flex: none;
  padding: 0 var(--sp-1);
  font-size: var(--fs-12);
  line-height: var(--lh-18);
  color: var(--fg-secondary);
  background: var(--bg-hover);
  border-radius: var(--radius-xs);
}
.pp-shell {
  /* \u5E03\u5C40\u53EA\u6709\u300C\u56FE\u6807\u8F68 + \u5DE6\u9762\u677F 270 + \u4E3B\u533A\u300D\u4E24\u5217\uFF1A
     /api-detail\u3001/api-test\u3001/doc\u3001/history \u56DB\u4E2A\u8DEF\u7531\u7684\u5DE6\u9762\u677F
     \u90FD\u53EA\u6709 1 \u4E2A 270 \u5217\uFF0C\u5DE6\u9762\u677F\u5185\u5BB9\u968F rail \u4E00\u7EA7\u9879\u5207\u6362\u3002
     \u6B64\u524D\u8FD9\u91CC\u8FD8\u6709\u7B2C\u4E8C\u5217\u5E38\u9A7B\u4FA7\u680F .pp-sider\uFF0812 \u6761\u8DEF\u7531\uFF09\uFF0C\u4E24\u5217 270 \u5408\u8BA1 540px
     \u628A\u4E3B\u533A\u538B\u5230 1090 \u2014\u2014 \u4E0E\u57FA\u51C6\u5E03\u5C40\u4E0D\u7B26\u3002\u4FA7\u680F\u5DF2\u5220\u9664\uFF0C12 \u6761\u8DEF\u7531\u6539\u4E3A
     rail \u9879\u70B9\u51FB\u540E\u7684\u4E8C\u7EA7\u6D6E\u5C42\uFF08.pp-menu\uFF09\uFF0C\u4E3B\u533A\u56E0\u6B64\u62FF\u56DE 270px\u3002 */
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  min-height: 0;
  position: relative;
}

/* \u2014\u2014 \u4FA7\u680F\u5E38\u9A7B\u83DC\u5355\u5DF2\u5220\u9664 \u2014\u2014
   \u5E03\u5C40\u53EA\u6709\u4E00\u5217 270 \u5DE6\u9762\u677F\uFF0C12 \u6761\u8DEF\u7531\u4E0D\u518D\u662F\u5E38\u9A7B\u5217\u8868\uFF0C\u6539\u4E3A rail \u9879\u70B9\u51FB\u540E\u7684
   \u4E8C\u7EA7\u6D6E\u5C42\u83DC\u5355\uFF08.pp-menu\uFF0C\u7531 Body.js \u7684 MenuTree \u6E32\u67D3\uFF09\u3002
   .pp-sider / .pp-sider-group / .pp-sider-item / .pp-sider-icon / .pp-sider-spacer
   \u4E94\u7EC4\u89C4\u5219\u4E00\u5E76\u5220\u9664\uFF0C\u907F\u514D\u6B7B\u4EE3\u7801\uFF1B\u4E0B\u9762\u7684 .pp-sider-title / .pp-sider-head /
   .pp-sider-tree / .pp-sider-label \u4FDD\u7559\u2014\u2014\u5B83\u4EEC\u662F\u300C\u9875\u9762\u5DE6\u9762\u677F\u300D\u7684\u5916\u58F3\uFF0C
   12 \u4E2A\u9875\u9762\u90FD\u5728\u7528\uFF08PageSidebar\uFF09\u3002 */
.pp-sider-label {
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
}
/* \u9875\u9762\u5DE6\u9762\u677F\u7684\u641C\u7D22\u884C\uFF1A\u5B9E\u6D4B **32px**\uFF08= --ctl-h\uFF09\uFF0C\u5728\u6EDA\u52A8\u533A\u5185\u9876\u90E8\u3002
   \u65E9\u524D\u8BB0\u7684\u300C\u5934\u90E8 56\u300D\u5176\u5B9E\u662F\u300C8 padding + 40 \u9879\u76EE\u540D\u884C + 8 \u95F4\u9699\u300D\u7684\u6574\u4F53\u2014\u2014
   \u9879\u76EE\u540D\u884C\u7531 .pp-sider-title \u5355\u72EC\u627F\u62C5\uFF08\u4E94\u8F6E\u4FEE\u6B63\uFF09\u3002
   \u6CE8\uFF1A.pp-sider-title / .pp-sider-head / .pp-sider-tree / .pp-sider-label \u56DB\u4E2A\u7C7B
   \u73B0\u5728\u53EA\u670D\u52A1\u300C\u9875\u9762\u5DE6\u9762\u677F\u300D\uFF08PageSidebar\uFF09\uFF0C\u4E0E\u5DF2\u5220\u9664\u7684\u5E38\u9A7B\u4FA7\u680F\u65E0\u5173\u3002 */
.pp-sider-head {
  display: flex;
  align-items: center;
  gap: var(--sp-2);
  height: var(--ctl-h);
  padding: 0;
  flex: none;
}
/* \u5934\u90E8\u91CC\u7684\u641C\u7D22\u6846\u5403\u6EE1\u5269\u4F59\u5BBD\u5EA6 */
.pp-sider-head > .pp-input {
  flex: 1;
  min-width: 0;
}
/* \u5934\u90E8\u53F3\u4FA7\u7684\u300C+ \u65B0\u5EFA\u300D\u6309\u94AE\u9760\u53F3\uFF08\u641C\u7D22\u6846 + \u56FE\u6807\u6309\u94AE\u540C\u4E00\u884C\u4E24\u7AEF\u5BF9\u9F50\uFF09\u3002
   \u6309\u94AE\u5728 shell \u91CC\u5305\u4E86\u4E00\u5C42 .pp-menu-anchor\uFF08\u4E09\u7EA7\u83DC\u5355\u951A\u70B9\uFF09\uFF0C\u4E24\u79CD\u5F62\u6001\u90FD\u8986\u76D6\u3002 */
.pp-sider-head > .pp-menu-anchor,
.pp-sider-head > .pp-btn:last-child {
  margin-left: auto;
  flex: none;
}
/* \u6811\u6EDA\u52A8\u533A\uFF1A\u5DE6\u9762\u677F\u7684\u6EDA\u52A8\u533A\uFF0C\u5DE6\u5185\u8FB9\u8DDD 8px\u3002
   \u5934\u90E8\u5185\u8FB9\u8DDD\u4E0B\u653E\u5230 .pp-sider \u4E4B\u540E\uFF0C\u6811\u533A\u81EA\u5DF1\u5E26 8/12 \u5185\u8FB9\u8DDD\u3002 */
.pp-sider-tree {
  flex: 1;
  min-height: 0;
  overflow-y: auto;
  display: flex;
  flex-direction: column;
  gap: var(--sp-1);
  padding: var(--sp-2) var(--sp-3);
}

/* \u2014\u2014 \u5F39\u5C42\u83DC\u5355\uFF08\u4E09\u7EA7\uFF09\u2014\u2014
   \u4E00\u7EA7\u9762\u677F\u6302\u5728\u89E6\u53D1\u6309\u94AE\u4E0B\u65B9\uFF1B\u4E8C\u7EA7\u3001\u4E09\u7EA7\u5411\u53F3/\u5DE6\u6D6E\u51FA\u5E76\u5782\u76F4\u5BF9\u9F50\u5230\u89E6\u53D1\u9879\u3002
   \u89C4\u683C\uFF1A\u9879\u9AD8 32px\u3001\u5185\u8FB9\u8DDD 0 8px\u3001\u5B50\u83DC\u5355\u7BAD\u5934\u5BBD 10px \u9760\u53F3 16px\u3001
   \u5206\u7EC4\u6807\u9898 12px/500 \u5185\u8FB9\u8DDD 0 16px\u3001\u9762\u677F\u5706\u89D2 8px + \u4E24\u6BB5\u5F0F\u6295\u5F71\u3002 */
.pp-menu-anchor {
  position: relative;
  display: inline-flex;
  flex: none;
}
/* \u9762\u677F\u5185\u7684\u9879\u951A\u70B9\u5FC5\u987B\u6491\u6EE1\u5BBD\u5EA6\uFF0C\u5426\u5219\u5B50\u9762\u677F\u7684 right:100% \u4F1A\u8D34\u5230\u6587\u5B57\u800C\u4E0D\u662F\u9762\u677F\u8FB9\u7F18 */
.pp-menu .pp-menu-anchor {
  display: block;
  width: 100%;
}
.pp-menu {
  /* \u7528 fixed \u800C\u4E0D\u662F absolute\uFF1A\u5BBF\u4E3B\u4FA7\u8FB9\u680F\u9762\u677F\u662F 720px \u4E14\u5E26 overflow:hidden/clip\uFF0C
     \u4E09\u7EA7\u7EA7\u8054\uFF08200\xD73\uFF09\u4ECE\u6309\u94AE\u5F80\u5DE6\u5C55\u5F00\u4F1A\u8D8A\u51FA\u5BB9\u5668\u5DE6\u8FB9\u754C\u88AB\u88C1\u6389\u3002
     fixed \u4E0D\u53D7\u7956\u5148 overflow \u88C1\u526A\uFF0C\u5750\u6807\u7531 JS \u7528 getBoundingClientRect \u7ED9\u51FA\u3002 */
  position: fixed;
  z-index: var(--z-menu);
  min-width: var(--menu-w);
  padding: var(--menu-pad);
  overflow: visible;
  background: var(--bg-surface);
  border: 1px solid var(--border);
  border-radius: var(--radius-card);
  box-shadow: var(--shadow-menu);
}
/* \u5185\u5C42\u6EDA\u52A8\u5BB9\u5668\uFF1A\u53EA\u6709\u5B83\u9650\u9AD8\u5E76\u6EDA\u52A8\uFF0C\u4FDD\u8BC1\u7236\u9762\u677F\u4ECD\u53EF overflow: visible */
.pp-menu-scroll {
  max-height: calc(var(--menu-item-h) * 12);
  overflow: auto;
}
/* \u4E8C\u7EA7 / \u4E09\u7EA7\u9762\u677F\uFF1A\u76F8\u5BF9\u7236\u9879\u6D6E\u51FA\u3002\u56E0\u4E3A\u89E6\u53D1\u6309\u94AE\u5728\u4E3B\u533A\u53F3\u7F18\uFF0C
   \u5B50\u9762\u677F\u7EDF\u4E00\u5411\u5DE6\u5F00\uFF08\u9760\u8FB9\u65F6\u540C\u6837\u7FFB\u8F6C\u65B9\u5411\uFF09\u3002 */
/* \u5B50\u9762\u677F\u5C42\u7EA7\uFF1A\u9010\u5C42 +1\uFF0C\u907F\u514D\u6D45\u5C42\u76D6\u4F4F\u5DF2\u5C55\u5F00\u7684\u6DF1\u5C42\u5185\u5BB9 */
.pp-menu[data-depth="2"] { z-index: calc(var(--z-menu) + 1); }
.pp-menu[data-depth="3"] { z-index: calc(var(--z-menu) + 2); }
.pp-menu .pp-menu .pp-menu {
  z-index: calc(var(--z-menu) + 2);
}
/* \u5B50\u9762\u677F\u5185\u4E0D\u518D\u9700\u8981\u81EA\u5DF1\u7684\u5185\u5C42\u6EDA\u52A8\u9650\u9AD8 */
.pp-menu .pp-menu-scroll {
  max-height: calc(var(--menu-item-h) * 12);
}
.pp-menu-item {
  display: flex;
  align-items: center;
  gap: var(--sp-2);
  width: 100%;
  height: var(--menu-item-h);
  padding: 0 var(--sp-2);
  font-family: var(--font-sans);
  font-size: var(--fs-14);
  line-height: var(--lh-20);
  color: var(--fg);
  text-align: left;
  text-decoration: none;
  background: transparent;
  border: none;
  border-radius: var(--radius-ctl);
  cursor: pointer;
  white-space: nowrap;
  overflow: hidden;
}
.pp-menu-item:hover,
.pp-menu-item[data-open="true"] {
  background: var(--bg-hover);
}
.pp-menu-item:focus-visible {
  outline: 2px solid var(--accent);
  outline-offset: -2px;
}
.pp-menu-item[data-active="true"] {
  color: var(--accent);
  font-weight: var(--fw-medium);
}
.pp-menu-item[disabled] {
  color: var(--fg-tertiary);
  cursor: not-allowed;
}
.pp-menu-label {
  min-width: 0;
  flex: 1;
  overflow: hidden;
  text-overflow: ellipsis;
}
/* \u5B50\u83DC\u5355\u7BAD\u5934\uFF1A10px \u5BBD\uFF0C\u4E24\u6761 1.5px \u659C\u7EBF */
.pp-menu-arrow {
  flex: none;
  width: var(--sp-3);
  height: var(--icon-sm);
  color: var(--fg-tertiary);
  font-size: var(--fs-12);
  line-height: var(--icon-sm);
  text-align: center;
}
.pp-menu-hint {
  flex: none;
  margin-left: auto;
  font-family: var(--font-mono);
  font-size: var(--fs-12);
  color: var(--fg-tertiary);
}
.pp-menu-group {
  height: var(--ctl-h);
  padding: 0 var(--ctl-pad-x);
  font-size: var(--fs-12);
  line-height: var(--lh-20);
  font-weight: var(--fw-medium);
  color: var(--fg-tertiary);
  white-space: nowrap;
}
.pp-menu-sep {
  height: 1px;
  margin: var(--sp-1) calc(var(--sp-2) * -1);
  background: var(--border);
}

/* \u2014\u2014 \u9875\u7B7E\u6761\uFF0844px \u5361\u7247\u5F0F\uFF09\u2014\u2014 */
.pp-tabbar {
  display: flex;
  align-items: flex-end;
  height: var(--tabbar-h);
  padding: 0 var(--sp-2);
  background: var(--bg-surface);
  border-bottom: 1px solid var(--border);
  overflow-x: auto;
  overflow-y: hidden;
  scrollbar-width: none;
}
.pp-tabbar::-webkit-scrollbar {
  height: calc(var(--scrollbar) * 0);
}
.pp-tabbar-item {
  display: inline-flex;
  align-items: center;
  gap: var(--sp-1);
  height: var(--tabbar-h);
  padding: 0 var(--sp-4);
  font-size: var(--fs-14);
  line-height: var(--lh-20);
  color: var(--fg-secondary);
  background: transparent;
  border: none;
  border-left: 1px solid var(--border);
  cursor: pointer;
  white-space: nowrap;
  flex: none;
}
.pp-tabbar-item:first-child {
  border-left: none;
}
.pp-tabbar-item:hover {
  color: var(--fg);
}
/* \u6FC0\u6D3B\uFF1A\u767D\u5E95 + \u5DE6\u53F3 1px \u8FB9\u6846 + \u6DF1\u8272\u6587\u5B57 */
.pp-tabbar-item[data-active="true"] {
  color: var(--fg-strong);
  background: var(--bg-surface);
  border-right: 1px solid var(--border);
  border-top: 1px solid transparent;
  font-weight: var(--fw-medium);
}
.pp-tabbar-close {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: var(--icon-sm);
  height: var(--icon-sm);
  margin-left: var(--sp-1);
  color: var(--fg-tertiary);
  background: transparent;
  border: none;
  border-radius: var(--radius-sm);
  cursor: pointer;
}
.pp-tabbar-close:hover {
  color: var(--fg);
  background: var(--bg-hover);
}

/* \u2014\u2014 \u4E3B\u533A\uFF08v2\uFF1A\u5360\u6EE1\u5269\u4F59\u5BBD\u5EA6\uFF09\u2014\u2014 */
/* \u4E3B\u533A\u662F\u5BB9\u5668\u67E5\u8BE2\u7684\u951A\u70B9\uFF1A\u4FA7\u8FB9\u680F\u91CC\u7684\u5BBD\u5EA6\u53EA\u6709 400~700px\uFF0C\u9875\u9762\u5185\u90E8\u5E03\u5C40\u5FC5\u987B\u6309
   \u300C\u5BB9\u5668\u5BBD\u5EA6\u300D\u800C\u4E0D\u662F\u300C\u89C6\u53E3\u5BBD\u5EA6\u300D\u81EA\u9002\u5E94\u2014\u2014\u7528 @media \u5224\u65AD\u89C6\u53E3\u6C38\u8FDC\u547D\u4E2D\u4E0D\u4E86\u7A84\u6001\u3002 */
.pp-main-v2 {
  min-width: 0;
  min-height: 0;
  overflow: auto;
  background: var(--bg-app);
  container-type: inline-size;
  container-name: ppmain;
  /* \u5E2E\u52A9\u6D6E\u5C42\u7684\u5B9A\u4F4D\u53C2\u7167\uFF08.pp-help-card \u7528 absolute \u8D34\u53F3\u4E0A\u89D2\uFF09 */
  position: relative;
}

/* \u2014\u2014 \u9875\u5934 \u2014\u2014 */
/* \u9875\u5934\uFF1A\u4E0B\u8FB9\u6846 1px / padding 16px 20px 16px 14px / \u6700\u5927\u5BBD 1512px */
.pp-page-head {
  display: flex;
  align-items: center;
  gap: var(--sp-3);
  max-width: var(--content-max-w);
  padding: var(--sp-4) var(--sp-5) var(--sp-4) var(--sp-3);
  background: var(--bg-surface);
  border-bottom: 1px solid var(--border);
}
/* \u6982\u89C8\u9875\u5934\uFF1A\u6807\u9898 18px / 700 */
/* \u9875\u5934\u89C4\u683C\uFF1A\u4E0B\u8FB9\u6846 1px\u3001\u6700\u5927\u5BBD 1512px\u3001padding 16px 20px 16px 14px\u3002
   \u7A84\u5BB9\u5668\uFF08\u4FA7\u8FB9\u680F\u91CC\u53EA\u6709 455px\uFF09\u65F6\u52A8\u4F5C\u533A\u5FC5\u987B\u6362\u884C\uFF0C\u5426\u5219\u4F1A\u628A\u9875\u9762\u9876\u51FA 111~693px \u6A2A\u5411\u6EA2\u51FA\u3002 */
/* \u9875\u5934\uFF1A\u5168\u7AD9 11 \u4E2A\u9875\u9762\u5171\u7528\u540C\u4E00\u5957\u89C4\u683C\uFF08\u539F\u7C7B\u540D .pp-overview-head \u8BED\u4E49\u9519\u4F4D\uFF0C
   .pp-page-head \u662F\u89C4\u8303\u540D\uFF0C\u4E24\u8005\u5171\u7528\u540C\u4E00\u7EC4\u89C4\u5219\uFF1Bdoc \u9875\u7684 .pp-doc-head \u540C\u7406\uFF09\u3002
   \u6570\u503C = padding 16 20 16 14 + \u4E0B\u8FB9\u6846 + max-width 1512\u3002 */
.pp-page-head,
.pp-overview-head {
  display: flex;
  align-items: center;
  flex-wrap: nowrap;
  gap: var(--sp-2) var(--sp-3);
  width: 100%;
  max-width: var(--content-max-w);
  padding: var(--sp-4) var(--sp-5) var(--sp-4) var(--sp-3);
  background: var(--bg-surface);
  border-bottom: 1px solid var(--border);
}
/* \u9875\u5934\u526F\u6807\u9898\uFF1A\u6807\u9898\u53F3\u4FA7\u7684\u5F53\u524D\u5BF9\u8C61\u540D\uFF08\u8C03\u8BD5\u9875\u53EF\u76F4\u63A5\u7F16\u8F91\u63A5\u53E3\u540D\uFF0C\u5176\u4ED6\u9875\u7559\u7A7A\uFF09 */
.pp-page-head-sub {
  min-width: 0;
  font-size: var(--fs-13);
  line-height: var(--lh-20);
  color: var(--fg-tertiary);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
/* \u9875\u5934\u5185\u8054\u8F93\u5165\uFF1A\u65E0\u8FB9\u6846\uFF0C\u60AC\u505C\u624D\u663E\u4E0B\u5212\u7EBF\uFF0C\u805A\u7126\u663E\u8FB9\u6846\u2014\u2014\u770B\u8D77\u6765\u662F\u6807\u9898\u7684\u4E00\u90E8\u5206 */
.pp-page-head-input {
  flex: 0 1 auto;
  width: 200px;
  height: var(--ctl-h);
  padding: 0 var(--ctl-pad-x-sm);
  font-family: var(--font-sans);
  color: var(--fg);
  background: transparent;
  border: 1px solid transparent;
  border-radius: var(--radius-ctl);
}
.pp-page-head-input:hover {
  border-color: var(--border);
}
.pp-page-head-input:focus {
  outline: none;
  background: var(--bg-surface);
  border-color: var(--accent);
}
/* \u8C03\u8BD5\u9875\u63D0\u793A\uFF1A\u5355\u884C\u5C0F\u5B57\uFF0C\u4E0D\u5360\u5361\u7247\u9AD8\u5EA6 */
.pp-debug-hint {
  margin: 0;
  font-size: var(--fs-12);
  line-height: var(--lh-18);
  color: var(--fg-tertiary);
}
.pp-page-head-title,
.pp-overview-title {
  margin-right: auto;
  font-size: var(--fs-18);
  line-height: var(--lh-24);
  font-weight: 700;
  color: var(--fg-strong);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
/* \u52A8\u4F5C\u533A\uFF08inline-flex / \u9AD8 32px\uFF09\u3002
   \u52A0 flex-wrap \u4E0E min-width:0\uFF1A\u52A8\u4F5C\u533A\u91CC\u585E 4 \u4E2A\u63A7\u4EF6\u65F6\uFF08\u603B\u89C8\u9875\uFF09\u5728 455px \u5BB9\u5668\u91CC\u5FC5\u7136\u6EA2\u51FA\uFF0C
   \u5141\u8BB8\u6362\u884C\u662F\u552F\u4E00\u4E0D\u6539\u8BED\u4E49\u7684\u89E3\u6CD5\uFF1B\u5B50\u63A7\u4EF6\u7528 flex:0 1 auto \u5141\u8BB8\u6536\u7F29\u3002 */
.pp-overview-actions {
  display: inline-flex;
  align-items: center;
  justify-content: flex-end;
  flex-wrap: wrap;
  gap: var(--sp-2);
  min-width: 0;
  margin-left: auto;
  min-height: var(--ctl-h);
}
.pp-overview-actions > .pp-input,
.pp-overview-actions > .pp-select {
  flex: 0 1 auto;
  min-width: 96px;
}
/* \u9875\u5934\u52A8\u4F5C\u533A\u91CC\u7684\u884C\u5185\u63D0\u793A\uFF08\u590D\u5236\u6210\u529F\u7B49\uFF09\uFF1A\u538B\u6210\u4E0E\u6309\u94AE\u540C\u57FA\u7EBF\u7684\u8272\u5B57\uFF0C\u4E0D\u6491\u9AD8\u52A8\u4F5C\u533A */
.pp-overview-actions .pp-note {
  padding: 0 var(--sp-2);
  border: none;
  background: transparent;
}
/* \u6587\u6863\u9875\u5934\uFF1A\u4E0E\u6982\u89C8\u540C\u89C4\u683C */
.pp-doc-head {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: var(--sp-2) var(--sp-3);
  width: 100%;
  max-width: var(--content-max-w);
  padding: var(--sp-4) var(--sp-5) var(--sp-4) var(--sp-3);
  background: var(--bg-surface);
  border-bottom: 1px solid var(--border);
}
.pp-doc-title {
  margin-right: auto;
  font-size: var(--fs-18);
  line-height: var(--lh-24);
  font-weight: 700;
  color: var(--fg-strong);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
/* \u6A2A\u5411\u8868\u5355\u6805\u683C\uFF08fit-content(360px) 1fr / gap 16px\uFF09 */
.pp-form-grid {
  display: grid;
  grid-template-columns: fit-content(360px) minmax(0, 1fr);
  /* \u884C\u8DDD 12px\uFF1A\u4E0E .pp-form-row\uFF08min-height 32 + margin-bottom 12 = 44px \u8282\u594F\uFF09\u5BF9\u9F50\uFF0C\u5217\u8DDD\u4FDD\u6301 16px */
  gap: var(--sp-3) var(--sp-4);
  align-items: center;
}
/* settings\u300C\u4FDD\u5B58\u300D\u884C\uFF1A\u672A\u4FDD\u5B58\u6807\u8BB0 + \u4E3B\u6309\u94AE\u9760\u53F3\uFF08\u4FDD\u5B58\u52A8\u4F5C\u6536\u8FDB\u6240\u5C5E\u9762\u677F\uFF0C\u4E0D\u518D\u6302\u5728\u9875\u5934\uFF09 */
.pp-form-actions {
  display: flex;
  align-items: center;
  justify-content: flex-end;
  gap: var(--sp-2);
  margin-top: var(--sp-4);
  min-height: var(--ctl-h);
}
/* .pp-form-row \u91CC\u7684\u8F93\u5165\u6846\u5403\u5269\u4F59\u5BBD\uFF08settings \u5B58\u50A8\u8DEF\u5F84\u53EA\u8BFB\u884C\u7B49\uFF09\uFF0C\u66FF\u4EE3\u5185\u8054 flex:1 */
.pp-form-row > .pp-input {
  flex: 1;
  min-width: 0;
}
.pp-page-head-main {
  min-width: 0;
  flex: 1;
}
.pp-page-head .pp-page-title {
  margin: 0 0 var(--sp-1) 0;
}
.pp-page-desc {
  font-size: var(--fs-13);
  line-height: var(--lh-20);
  color: var(--fg-secondary);
  margin: 0;
}
.pp-page-actions {
  display: flex;
  align-items: center;
  gap: var(--sp-2);
  flex: none;
}

/* \u2014\u2014 \u5168\u7AD9\u5DE6\u9762\u677F\u7EDF\u4E00\u5916\u58F3\uFF08PageSidebar\uFF09\u2014\u2014
   \u4E94\u4E2A\u4E00\u7EA7\u8DEF\u7531\u7684\u5DE6\u9762\u677F\u51E0\u4F55\u5B8C\u5168\u76F8\u540C\uFF1A\u9879\u76EE\u540D\u884C 40 + \u6EDA\u52A8\u533A\uFF08\u641C\u7D22 56 \u5438\u9876 + \u5185\u5BB9\uFF09\u3002
   \u8FD9\u91CC\u628A\u4E09\u6BB5\u7684\u5173\u7CFB\u56FA\u5B9A\u4E0B\u6765\uFF0C12 \u9875\u5171\u7528\u4E00\u5957\uFF0C\u907F\u514D\u6BCF\u9875\u5404\u5199\u4E00\u904D\u3002 */
.pp-panel {
  display: flex;
  flex-direction: column;
  min-height: 0;
}
/* \u6EDA\u52A8\u533A\uFF1A\u6811/\u5217\u8868\u72EC\u7ACB\u6EDA\u52A8\uFF0C\u5934\u90E8\u4E0E\u9879\u76EE\u540D\u884C\u56FA\u5B9A */
.pp-sider-tree {
  display: flex;
  flex-direction: column;
  gap: var(--sp-1);
  flex: 1 1 auto;
  min-height: 0;
  overflow-y: auto;
  padding: var(--sp-2) var(--sp-3);
}
/* \u641C\u7D22\u884C\u5728\u6EDA\u52A8\u533A\u5185\u5438\u9876 */
.pp-sider-tree > .pp-sider-head {
  position: sticky;
  top: 0;
  z-index: var(--z-sticky);
  margin: calc(var(--sp-2) * -1) calc(var(--sp-3) * -1) 0;
  padding: var(--sp-2) var(--sp-3);
  background: var(--bg-surface);
}

/* \u2014\u2014 \u9762\u677F\u5316\u5B9E\u4F53\u6811\uFF08\u66FF\u4EE3\u901A\u680F .pp-col-left\uFF09\u2014\u2014 */
/* \u5DE6\u6811\u662F\u300C\u8D34\u7740\u4FA7\u680F\u7684\u6574\u5217\u767D\u5E95\u300D\uFF0C\u4E0D\u662F\u5361\u7247\uFF08\u4E8C\u6B21\u5B9E\u6D4B\uFF1A270\xD71173 / bg \u900F\u660E /
   border 0 / radius 0 / padding 0\uFF0C\u5B50\u5C42\u7EAF\u767D\u6574\u5217\uFF0C\u53F3\u4FA7\u76F8\u90BB\u662F 1px \u5206\u9694\uFF09\u3002
   \u6545\u8FD9\u91CC\u53BB\u6389\u8FB9\u6846/\u5706\u89D2/\u5185\u8FB9\u8DDD\uFF0C\u53EA\u7559\u53F3\u5206\u9694\u7EBF\uFF1B\u5185\u8FB9\u8DDD\u4E0B\u653E\u5230 .pp-sider-head / .pp-tree\u3002 */
.pp-panel {
  width: var(--panel-w);
  flex: none;
  min-height: 0;
  overflow: auto;
  padding: 0;
  background: var(--bg-surface);
  border: 0;
  border-right: 1px solid var(--border);
  border-radius: 0;
}
/* \u6811\u884C\u5728\u6241\u5E73\u9762\u677F\u91CC\u5DE6\u7F29\u8FDB 8px\uFF08\u6811\u533A\u5DE6\u5185\u8FB9\u8DDD 8px\uFF0C
   \u539F margin 16px \u662F\u7ED9\u5361\u7247\u5185\u8FB9\u8DDD\u7559\u7684\u4F59\u91CF\uFF09 */
.pp-panel .pp-tree-row {
  margin: 0 var(--sp-2);
}
/* \u4E09\u5C42\u6811\u8282\u70B9\uFF08.pp-tree-node\uFF09\u4E0E .pp-tree-row \u5E38\u540C\u884C\u53CC\u6302\uFF1A\u8FD9\u91CC\u8865\u4E00\u6761\u540C\u6743\u91CD\u3001
   \u4F4D\u7F6E\u5728\u540E\u7684\u89C4\u5219\uFF0C\u4FDD\u8BC1\u9762\u677F\u5185\u4E09\u5C42\u6811\u7684 margin \u4E0D\u88AB\u4E0A\u9762\u7684 .pp-panel .pp-tree-row \u6539\u56DE
   \uFF08\u6811\u533A\u5DE6\u5185\u8FB9\u8DDD 8px\uFF0C\u884C\u5BBD 254\uFF09\u3002 */
.pp-panel .pp-tree-node {
  margin: 0 var(--sp-2);
  height: var(--tree-row-h);
  font-size: var(--fs-14);
  color: var(--fg);
}
.pp-split {
  display: grid;
  /* \u5DE6\u5217\u56FA\u5B9A --sider-w\uFF08\u5B9E\u6D4B 270\uFF09\uFF0C\u53F3\u5217\u5403\u6EE1\u5269\u4F59\u5BBD\u5EA6\u3002
     \u539F clamp(--panel-w, 32%, --panel-w-max) \u5728\u5BBD\u7A97\u53E3\u91CC\u4F1A\u628A\u5DE6\u6811\u62C9\u5230 300px+\uFF0C
     \u4E0E\u300C\u56FA\u5B9A 270\u300D\u4E0D\u7B26\u3002 */
  grid-template-columns: var(--sider-w) minmax(0, 1fr);
  /* \u8D34\u8FB9\u6574\u5217\uFF1A\u65E0\u95F4\u8DDD\u3001\u65E0\u5916\u5C42\u5185\u8FB9\u8DDD */
  gap: 0;
  align-items: stretch;
  padding: 0;
  min-height: 0;
  flex: 1 1 auto;
}
/* \u5E76\u6392\u65F6\u9762\u677F\u5BBD\u5EA6\u7531 grid \u8F68\u9053\u51B3\u5B9A\uFF0C\u81EA\u8EAB\u4E0D\u518D\u5B9A\u5BBD\uFF08\u5426\u5219\u6BD4\u8F68\u9053\u7A84\u4F1A\u7559\u767D\uFF09\uFF1B
   \u957F\u6B63\u6587\u6EDA\u52A8\u65F6\u5DE6\u6811 sticky \u5E38\u9A7B\uFF0C\u5207\u63A5\u53E3\u4E0D\u7528\u6EDA\u56DE\u9876\u90E8 */
.pp-split > .pp-panel {
  width: auto;
  position: sticky;
  top: 0;
  max-height: calc(100vh - var(--topbar-h) - var(--tabbar-h));
}
/* \u5806\u53E0\u65AD\u70B9\u4E0E env/mock/flow \u7EDF\u4E00 820px */
@container ppmain (max-width: 820px) {
  .pp-split {
    grid-template-columns: minmax(0, 1fr);
  }
  .pp-split .pp-panel {
    width: auto;
    position: static;
    /* \u5806\u53E0\u65F6\u76EE\u5F55\u6811\u5360\u6EE1\u6574\u5BBD\uFF1B\u9AD8\u5EA6\u7ED9\u5230 14 \u884C\uFF08\u7EA6 500px\uFF09\u2014\u2014\u5217\u8868\u533A\u592A\u77EE\u65F6\u7FFB\u76EE\u5F55\u5F88\u8D39\u52B2 */
    max-height: calc(var(--row-h) * 14);
  }
}
/* \u6587\u6863\u9875\u4E3B\u5217\uFF1A\u951A\u70B9\u6761 sticky \u5728\u9876\u90E8\uFF0C\u6B63\u6587\u5728\u4E0B\u65B9\u72EC\u7ACB\u6EDA\u52A8 */
/* \u4E24\u680F\u9875\uFF08\u5DE6\u6811 + \u53F3\u5185\u5BB9\uFF09\u7684\u5916\u5C42\u5185\u5BB9\u533A\u5FC5\u987B\u8D34\u8FB9\uFF1A\u300C\u5DE6\u6811 + \u53F3\u5185\u5BB9\u300D\u662F\u6574\u5757\u8D34\u8FB9\u7684\uFF0C
   16px \u5185\u8FB9\u8DDD\u53EA\u52A0\u5728\u53F3\u5217\u5185\u5BB9\u81EA\u5DF1\u8EAB\u4E0A\u3002
   \u5355\u680F\u9875\uFF08\u603B\u89C8 / \u5386\u53F2 / \u5BFC\u5165 / \u641C\u7D22\uFF09\u4FDD\u7559 16px\u3002 */
.pp-overview-content:has(> .pp-split),
.pp-overview-content:has(> .pp-env-layout),
.pp-overview-content:has(> .pp-debug-layout),
.pp-overview-content:has(> .pp-flow-layout),
.pp-overview-content:has(> .pp-mock-layout),
.pp-overview-content:has(> .pp-io-layout) {
  padding: 0;
  /* \u4E24\u680F\u9875\u6491\u6EE1\u5269\u4F59\u9AD8\u5EA6\uFF1A\u5DE6\u6811\u662F\u901A\u9AD8\u6574\u5217\uFF0C\u5185\u5BB9\u4E0D\u8DB3\u65F6\u4E5F\u5230\u5E95 */
  flex: 1;
  min-height: 0;
}
/* \u53F3\u5217\u5185\u5BB9\uFF1A\u5916\u6846\u8D34\u8FB9\uFF08margin 0\uFF09\uFF0C\u7559\u767D\u7531\u53F3\u5217\u81EA\u8EAB padding \u63D0\u4F9B\u2014\u2014
   \u53F3\u5217\u662F\u767D\u5E95\u6574\u5217\u3001\u5185\u5BB9\u81EA\u5E26\u5185\u8FB9\u8DDD\u3002
   \u8FD9\u6837\u5DE6\u6811\u53F3\u8FB9\u7F18\u7684 1px \u5206\u9694\u7EBF\u5C31\u662F\u4E24\u5217\u552F\u4E00\u5206\u754C\uFF0C\u540C\u65F6\u5185\u5BB9\u4E0D\u4F1A\u8D34\u7740\u7EBF\u3002 */
.pp-split > .pp-pane,
.pp-split > .pp-doc-main,
.pp-env-layout > .pp-env-main,
.pp-flow-layout > .pp-flow-main {
  margin: 0;
  padding: var(--sp-4) var(--sp-5);
  /* \u53F3\u5217\u4E5F\u662F\u8D34\u8FB9\u767D\u5E95\u6574\u5217\uFF1A\u53BB\u6389 .pp-pane \u81EA\u5E26\u7684\u5361\u7247\u8FB9\u6846/\u5706\u89D2\uFF0C
     \u5426\u5219\u4E24\u680F\u4E4B\u95F4\u4F1A\u591A\u51FA\u4E00\u6761\u4E0E\u5206\u9694\u7EBF\u5E76\u884C\u7684\u7EBF */
  border: 0;
  border-radius: 0;
  background: var(--bg-surface);
}
/* \u53F3\u4E3B\u5217\u540C\u6837\u662F\u8D34\u8FB9\u6574\u5217\u767D\u5E95\uFF08bg \u767D / border 0 / radius 0\uFF09 */
.pp-doc-main {
  min-width: 0;
  min-height: 0;
  background: var(--bg-surface);
  border: 0;
  border-radius: 0;
  overflow: auto;
}
/* \u7A7A\u6001\u65F6\u4E3B\u5217\u72EC\u5360\u4E00\u884C\uFF08\u65E0\u5DE6\u6811\uFF09\uFF0C\u81EA\u5DF1\u6491\u6EE1\u9AD8\u5EA6\uFF1B\u8D34\u8FB9\u6574\u5217\uFF0C\u4E0D\u518D\u7559\u5916\u8FB9\u8DDD
   \uFF08\u5DE6\u6811\u4E0E\u53F3\u4E3B\u5217\u90FD\u8D34\u5230\u5BB9\u5668\u8FB9\u7F18\uFF09 */
.pp-page-flush > .pp-doc-main {
  display: flex;
  flex-direction: column;
  height: 100%;
  margin: 0;
}
.pp-doc-main .pp-page {
  /* \u6587\u6863\u9875\u5185\u5BB9\u533A padding 16 */
  padding: var(--sp-4);
}
/* \u5361\u5185\u9875\u5934\u4E0E\u5361\u5185\u6B63\u6587\u5DE6\u7F18\u5BF9\u9F50\uFF1A\u6B63\u6587 padding \u662F --sp-5\uFF0C\u901A\u680F\u9875\u5934\u7684 --sp-3 \u5728\u5361\u5185\u4F1A\u9519\u4F4D 8px */
.pp-doc-main > .pp-doc-head {
  padding-left: var(--sp-5);
}
/* \u951A\u70B9\u6761\u5438\u9876\u65F6\u7ED9\u8DF3\u8F6C\u76EE\u6807\u7559\u51FA\u9AD8\u5EA6\uFF0C\u907F\u514D\u6807\u9898\u88AB\u6761\u6321\u4F4F\uFF08\u515C\u5E95\u951A\u70B9\u6761\u6298\u4E24\u884C\uFF09 */
.pp-doc-main [id^="sec-"] {
  scroll-margin-top: calc(var(--ctl-h-lg) * 2 + var(--sp-2));
}
.pp-split-wide {
  grid-template-columns: var(--panel-w) minmax(0, 1.4fr) minmax(0, 1fr);
}

/* \u2014\u2014 \u9876\u680F v2\uFF1A\u9762\u5305\u5C51 + \u56FE\u6807\u52A8\u4F5C \u2014\u2014 */
.pp-crumb {
  display: inline-flex;
  align-items: center;
  gap: var(--sp-1);
  font-size: var(--fs-12);
  color: var(--fg-tertiary);
  white-space: nowrap;
}
.pp-crumb-sep {
  color: var(--border-strong);
}
/* \u56FE\u6807\u6309\u94AE\uFF1A--hit \u5DF2\u4E0E --ctl-h \u540C\u4E3A 32\uFF0C\u6545\u6B63\u65B9\u5F62 32\xD732 \u4E0E\u540C\u884C\u6309\u94AE/\u8F93\u5165\u6846\u4E25\u683C\u7B49\u9AD8 */
.pp-icon-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: var(--hit);
  height: var(--hit);
  padding: 0;
  color: var(--fg-secondary);
  background: transparent;
  border: 1px solid transparent;
  border-radius: var(--ctl-radius);
  cursor: pointer;
}
.pp-icon-btn:hover {
  color: var(--fg);
  background: var(--bg-hover);
}
.pp-icon-btn:focus-visible {
  outline: 2px solid var(--accent);
  outline-offset: -2px;
}
.pp-icon-btn[data-active="true"] {
  color: var(--accent);
  border-color: var(--accent);
}
.pp-help {
  padding: var(--sp-2);
  font-size: var(--fs-13);
  line-height: var(--lh-20);
  color: var(--fg-secondary);
}
/* \u5E2E\u52A9\u5361\u7247\uFF1A\u539F\u6D6E\u5C42\u6539\u6210\u4E3B\u533A\u9876\u90E8\u5185\u5D4C\u5361\uFF08\u4E0D\u518D\u906E\u6321\u5185\u5BB9\uFF09 */
/* \u5E2E\u52A9\u5361\u7247\uFF1A\u6D6E\u5728\u4E3B\u533A\u53F3\u4E0A\u89D2\uFF0C\u4E0D\u5360\u6587\u6863\u6D41\u3002
   \u4E4B\u524D\u662F\u6587\u6863\u6D41\u5185\u5D4C\u5361\uFF0C\u63D2\u5728\u9875\u7B7E\u6761\u4E0E\u9875\u5934\u4E4B\u95F4\u4F1A\u628A\u9875\u9762\u6807\u9898\u5F80\u4E0B\u63A8\u4E00\u683C\uFF0C
   \u89C6\u89C9\u4E0A\u50CF\u591A\u4E86\u4E00\u4E2A\u9875\u7B7E\u3002\u6D6E\u5C42\u5B9A\u4F4D\u540E\u4E0E\u9875\u9762\u5185\u5BB9\u4E92\u4E0D\u5F71\u54CD\u3002 */
.pp-help-card {
  position: absolute;
  top: calc(var(--tabbar-h) + var(--sp-2));
  right: var(--sp-4);
  z-index: var(--z-menu);
  display: flex;
  flex-direction: column;
  gap: var(--sp-1);
  width: var(--popover-w);
  max-width: calc(100% - var(--sp-6));
  padding: var(--sp-3);
  background: var(--bg-surface);
  border: 1px solid var(--border);
  border-radius: var(--radius-card);
  box-shadow: var(--shadow-menu);
}
.pp-help-card-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--sp-2);
}
.pp-help-card-title {
  font-size: var(--fs-12);
  font-weight: var(--fw-medium);
  color: var(--fg-tertiary);
}



/* \u2014\u2014 \u9875\u5185\u951A\u70B9\u6761\uFF08\u539F\u53F3\u680F\u300C\u672C\u9875\u76EE\u5F55\u300D\u7684\u66FF\u4EE3\uFF09\uFF1A\u4E3B\u533A\u9876\u90E8 sticky \u6A2A\u5411 chips \u2014\u2014
   \u7A84\u5BB9\u5668\u91CC\u53F3\u4FA7\u5E38\u9A7B TOC \u4F1A\u5403\u6389 240px\uFF0C\u628A\u4E3B\u533A\u6324\u5230\u4E0D\u53EF\u8BFB\uFF1B\u6539\u6210\u6A2A\u5411\u6761\u540E
   \u53EA\u5360\u4E00\u884C\u7EB5\u5411\u9AD8\u5EA6\uFF0C\u4E3B\u533A\u5BBD\u5EA6\u4E0D\u53D7\u5F71\u54CD\uFF0C\u6EDA\u52A8\u65F6\u4ECD\u80FD\u8DF3\u8F6C\u3002 */
.pp-anchor-bar {
  position: sticky;
  top: 0;
  z-index: 2;
  display: flex;
  align-items: center;
  gap: var(--sp-1);
  /* 9 \u4E2A chip \u5728 400~700px \u4E3B\u533A\u5FC5\u7136\u653E\u4E0D\u4E0B\uFF1A\u5141\u8BB8\u6298\u884C\u800C\u4E0D\u662F\u85CF\u6389\u6EDA\u52A8\u6761\u76F2\u6EDA */
  flex-wrap: wrap;
  min-height: var(--ctl-h-lg);
  padding: 0 var(--sp-4);
  overflow-x: auto;
  background: var(--bg-surface);
  border-bottom: 1px solid var(--border);
  scrollbar-width: none;
}
.pp-anchor-bar::-webkit-scrollbar {
  height: calc(var(--scrollbar) * 0);
}
.pp-anchor-chip {
  display: inline-flex;
  align-items: center;
  flex: none;
  height: var(--ctl-h);
  padding: 0 var(--ctl-pad-x-sm);
  font-size: var(--fs-12);
  line-height: var(--lh-18);
  color: var(--fg-secondary);
  text-decoration: none;
  border: 1px solid transparent;
  border-radius: var(--radius-pill);
  cursor: pointer;
  white-space: nowrap;
}
.pp-anchor-chip:hover {
  color: var(--fg);
  background: var(--bg-hover);
}
.pp-anchor-chip[data-active="true"] {
  color: var(--accent);
  background: var(--accent-tint);
  border-color: var(--accent);
}

/* \u2014\u2014 \u5206\u7EC4\u6807\u9898\u884C\uFF1A\u6807\u9898\u9760\u5DE6\u3001\u52A8\u4F5C\u9760\u53F3 \u2014\u2014 */
/* \u8C03\u8BD5\u53F0\u53C2\u6570\u533A\uFF08\u5982 Headers \u7EC4\uFF09\u7528\u5B83\u5728\u5206\u7EC4\u6807\u9898\u53F3\u4FA7\u6302\u300C\u5E38\u7528\u8BF7\u6C42\u5934\u300D\u6309\u94AE\uFF1B
   .pp-group-title \u81EA\u5E26 3px \u4E3B\u8272\u7AD6\u7EBF\uFF0C\u8FD9\u91CC\u53EA\u8D1F\u8D23\u884C\u5185\u5DE6\u53F3\u5206\u680F\u3002 */
/* \u2014\u2014 \u8C03\u8BD5\u53F0 8 \u4E2A\u9875\u7B7E\u7684\u5185\u5BB9\u533A\uFF08\u7EDF\u4E00\u5916\u58F3\uFF09\u2014\u2014
   \u5404\u9875\u7B7E\u5185\u5BB9\u533A\u90FD\u6709\u4E00\u81F4\u7684\u5916\u5185\u8FB9\u8DDD\uFF1B\u6B64\u524D dsh \u5404\u9875\u7B7E\u81EA\u5DF1\u5199 margin\uFF0C
   \u5BFC\u81F4 Params / Body / Auth / \u8BBE\u7F6E \u7684\u7559\u767D\u5404\u4E0D\u76F8\u540C\u3002\u62BD\u6210 .pp-tab-pane \u540E 8 \u4E2A\u9875\u7B7E\u5B8C\u5168\u4E00\u81F4\u3002 */
.pp-tab-pane {
  padding: var(--sp-4) 0;
  min-width: 0;
}
/* \u9875\u7B7E\u5185\u5BB9\u533A\u7684\u9996\u4E2A\u6807\u9898\u7C7B\u5143\u7D20\u4E0D\u80FD\u518D\u5E26\u4E0A\u8FB9\u8DDD\uFF1A.pp-tab-pane \u5DF2\u6709 padding-top 16\uFF0C
   .pp-subtitle \u81EA\u5E26 margin-top 16\u3001.pp-group-title \u81EA\u5E26 margin-top 8\uFF0C
   \u53E0\u52A0\u540E\u4F1A\u53D8\u6210 32 / 24\uFF0C\u800C\u90A3\u4E2A margin \u5C31\u662F\u4ECE\u5185\u5BB9\u533A\u9876\u90E8\u7B97\u8D77\u3001\u53EA\u6709 16\u3002
   \u53EA\u53BB\u9996\u5143\u7D20\u7684 margin-top\uFF0C\u5176\u4F59\u6807\u9898\u4E4B\u95F4\u7684\u95F4\u8DDD\u7167\u539F\u503C\u4FDD\u7559\u3002 */
.pp-tab-pane > .pp-subtitle:first-child,
.pp-tab-pane > .pp-group-title:first-child,
.pp-tab-pane > .pp-group-head:first-child,
.pp-tab-pane > .pp-table-head:first-child {
  margin-top: 0;
}
/* Body \u5185\u5BB9\u533A\uFF1A\u4E0A 8 / \u4E0B 12 \u5185\u8FB9\u8DDD */
.pp-body-content {
  padding-top: var(--sp-2);
  padding-bottom: var(--sp-3);
  min-width: 0;
}
/* \u8BF7\u6C42\u4F53 / \u8BA4\u8BC1\u7684\u300C\u65E0\u5185\u5BB9\u300D\u6001\uFF1A\u5C45\u4E2D + 24px \u5185\u8FB9\u8DDD */
.pp-request-none {
  /* \u5C45\u4E2D + 24px \u5185\u8FB9\u8DDD\uFF0C\u53D6\u65E2\u6709\u539F\u503C\u3002
     \u8BE5\u7A7A\u6001\u5728 JSX \u91CC\u662F .pp-form-row \u7684\u5144\u5F1F\u8282\u70B9\uFF08\u4E0D\u662F\u5B50\u8282\u70B9\uFF09\uFF0C\u4E0D\u5B58\u5728\u53E0\u52A0 margin\uFF0C
     \u6545\u6309\u5B9E\u6D4B 24 \u5199\u6B7B\uFF0C\u4E0D\u505A\u8865\u507F\u3002 */
  padding: var(--sp-6);
  text-align: center;
  font-size: var(--fs-14);
  line-height: var(--lh-22);
  color: var(--fg-tertiary);
}
/* \u8868\u683C\u4E0A\u65B9\u7684\u8868\u5934\u884C\uFF1A\u4E0B\u8FB9\u6846 1px + padding 7px 12px\u3002
   7px \u4E0D\u5728 4/8/12 \u523B\u5EA6\u4E0A\uFF0C\u6309\u65E2\u6709\u539F\u503C\u4FDD\u7559\uFF0C\u7528 calc \u4FDD\u6301\u53EF\u8FFD\u6EAF\uFF088 - 1 = 7\uFF09\u3002 */
.pp-table-head {
  display: flex;
  align-items: center;
  gap: var(--sp-2);
  padding: calc(var(--sp-2) - 1px) var(--sp-3);
  border-bottom: 1px solid var(--border);
}

/* \u5C0F\u8282\u6807\u9898\uFF08.pp-subtitle\uFF09\uFF1A\u9AD8 20 / 14px / margin-top 16 / margin-bottom 8\u3002
   \u8FD9\u662F Params \u91CC\u300CPath \u53C2\u6570 / Query \u53C2\u6570\u300D\u8FD9\u7C7B\u5C0F\u8282\u6807\u9898\u7684\u89C4\u683C\uFF0C\u4E0E .pp-group-title
   \uFF08\u5E26 3px \u4E3B\u8272\u7AD6\u7EBF\u7684\u5206\u7EC4\u6807\u9898\uFF09\u662F\u4E24\u4E2A\u5C42\u7EA7\uFF1A\u5206\u7EC4\u6807\u9898\u7528\u4E8E\u9875\u7B7E\u5185\u7684\u5757\uFF0C\u5C0F\u8282\u6807\u9898\u7528\u4E8E\u5757\u5185\u3002 */
.pp-subtitle {
  /* \u9AD8 20 \u662F\u884C\u9AD8\u4E0D\u662F\u63A7\u4EF6\u9AD8\uFF0C\u6545\u7528 line-height \u6491\u8D77\uFF0C
     \u4E0D\u5199 height\uFF08heights.test \u53EA\u5141\u8BB8\u63A7\u4EF6\u9AD8\u5EA6\u7528\u5C3A\u5BF8 token\uFF09\u3002 */
  line-height: var(--lh-20);
  margin-top: var(--sp-4);
  margin-bottom: var(--sp-2);
  font-size: var(--fs-14);
  line-height: var(--lh-20);
  color: var(--fg);
}
.pp-group-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--sp-2);
  min-width: 0;
}
.pp-group-head > .pp-group-title {
  min-width: 0;
  margin-right: auto;
}

/* \u2014\u2014 \u884C\u5185\u6587\u5B57\u6309\u94AE\uFF1A\u65E0\u8FB9\u6846\u3001\u4E3B\u8272\u6587\u5B57\uFF0Chover \u53EA\u6362\u4E3B\u8272\u60AC\u505C\u8272 \u2014\u2014 */
/* \u8868\u683C\u4E0E\u5206\u7EC4\u6807\u9898\u91CC\u7684\u8F7B\u91CF\u52A8\u4F5C\uFF08\u300C\u5E38\u7528\u8BF7\u6C42\u5934\u300D\u300C\u6E05\u7A7A\u300D\u7B49\uFF09\uFF0C
   \u9AD8\u5EA6\u8D70 --ctl-h-sm \u4E0E .pp-btn-sm \u5BF9\u9F50\uFF0C\u907F\u514D\u4E0E\u8868\u683C\u884C\u9AD8\u6253\u67B6\u3002 */
/* \u6587\u5B57\u6309\u94AE\uFF1A\u4E0E\u5176\u5B83\u6309\u94AE\u540C\u9AD8\uFF08--ctl-h\uFF09\uFF0C\u53EA\u53BB\u6389\u8FB9\u6846\u4E0E\u5E95\u8272 */
.pp-btn-link {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex: none;
  height: var(--ctl-h);
  padding: 0 var(--ctl-pad-x-sm);
  font-family: var(--font-sans);
  font-size: var(--fs-13);
  line-height: var(--lh-20);
  color: var(--accent);
  background: transparent;
  border: 1px solid transparent;
  border-radius: var(--ctl-radius);
  cursor: pointer;
  white-space: nowrap;
}
.pp-btn-link:hover {
  color: var(--accent-hover);
}
.pp-btn-link:disabled {
  color: var(--fg-tertiary);
  cursor: not-allowed;
}

/* \u2014\u2014 \u8C03\u8BD5\u53F0\u4E0A\u4E0B\u5206\u680F\uFF1A\u8BF7\u6C42\u533A\u5728\u4E0A\u3001\u54CD\u5E94\u533A\u5728\u4E0B \u2014\u2014 */
/* \u5355\u680F\u7ED3\u6784\uFF08\u6574\u9875\u7EB5\u5411\u6392\u5E03\uFF09\uFF1A\u4E24\u533A\u90FD\u53EF\u6536\u7F29\uFF0Cgap 0\u2014\u2014
   \u8BF7\u6C42\u533A\u4E0E\u54CD\u5E94\u533A\u4E4B\u95F4\u53EA\u7559 .pp-dashline \u4E00\u6761\u865A\u7EBF\u3002
   \u9AD8\u5EA6\u94FE\uFF08origin/master\uFF09= .pp-debug-page(height:100%)
   \u2192 \u672C\u5BB9\u5668(flex column, min-height:0) \u2192 \u8BF7\u6C42\u533A\u53EF\u6536\u7F29 / \u54CD\u5E94\u533A\u5360\u6EE1\u5269\u4F59\u3002
   \u6CE8\u610F\uFF1A\u672C\u7C7B\u4E0E .pp-debug-page \u5728 debug.jsx \u540C\u5143\u7D20\u53E0\u52A0\uFF08\u6D4B\u8BD5\u9489\u4F4F\uFF09\uFF0C
   gap \u4E24\u5904\u58F0\u660E\u540C\u503C\uFF080\uFF09\uFF0C\u4EE5\u540E\u53EA\u6539\u8FD9\u91CC\u5373\u53EF\u3002 */
.pp-debug-split {
  display: flex;
  flex-direction: column;
  gap: 0;
  min-height: 0;
}
/* \u8BF7\u6C42\u533A\u4E0E\u54CD\u5E94\u533A\u90FD\u4E0D\u5957\u5361\u7247\uFF08\u8C03\u8BD5\u9875\u6CA1\u6709\u5361\u7247\u5C42\uFF09\uFF1A\u5185\u8FB9\u8DDD 0\u3001\u65E0\u8FB9\u6846\u3001\u900F\u660E\u5E95\uFF0C
   \u4E24\u533A\u4E4B\u95F4\u7531 .pp-dashline \u865A\u7EBF\u5206\u5F00\uFF08\u4E0A\u8FB9\u6846 1px dashed\u3001\u4E0A\u4E0B margin 8px\uFF09\u3002 */
.pp-debug-split > .pp-pane {
  padding: 0;
  border: none;
  border-radius: 0;
  background: transparent;
}
/* \u8BF7\u6C42\u533A\uFF1A\u53EA\u8D1F\u8D23\u6536\u7A84\uFF0C\u4E0D\u62A2\u9AD8\u5EA6\uFF1BURL \u884C/\u9875\u7B7E/\u8BF4\u660E\u5E38\u9A7B\uFF0C\u53EA\u6709\u9875\u7B7E\u4F53\u81EA\u5DF1\u6EDA\uFF08origin/master\uFF09 */
.pp-debug-request {
  display: flex;
  flex-direction: column;
  flex: 0 1 auto;
  min-width: 0;
  min-height: 0;
}
/* \u54CD\u5E94\u533A\uFF08origin/master \u9AD8\u5EA6\u94FE\uFF0C0.2.1 \u5DF2\u53D1\u5E03\u9A8C\u8BC1\uFF09\uFF1A\u4FDD\u5E95 8 \u884C\u9AD8\u3001\u5360\u6EE1\u5269\u4F59\u9AD8\u5EA6\uFF1B
   \u72B6\u6001\u6761/\u9875\u7B7E\u6761\u5E38\u9A7B\uFF0C\u9875\u7B7E\u4F53\u5185\u90E8\u6EDA\u3002\u672C\u5730\uFF08HEAD\uFF09\u66FE\u7528 flex 0 0 auto \u56FA\u5B9A\u4E0B\u9650\u4E0D\u6491\u6EE1
   \uFF08\u7A7A\u6001\u8D34\u8BF7\u6C42\u533A\u3001\u6574\u9875\u6EDA\u52A8\uFF09\uFF0C\u4E3A\u4FDD\u8BC1 master \u5360\u6EE1 + \u5185\u90E8\u6EDA\u884C\u4E3A\u53D6 master \u7B56\u7565\uFF1B
   \u672A\u53D1\u9001\u7A7A\u6001\u6837\u5F0F\u4E09\u6761\uFF08\u672C\u5730\u5B9E\u6D4B\u5F62\u6001\uFF09\u7EE7\u7EED\u4FDD\u7559\u3002 */
.pp-debug-request .pp-debug-tabbody {
  flex: 1 1 auto;
  min-height: 0;
  overflow: auto;
}
.pp-debug-response {
  display: flex;
  flex-direction: column;
  flex: 1 1 0;
  min-width: 0;
  min-height: calc(var(--row-h) * 8);
}
.pp-debug-response > [data-response-panel] {
  display: flex;
  flex-direction: column;
  flex: 1 1 auto;
  min-height: 0;
}
.pp-debug-response > [data-response-panel] > div {
  display: flex;
  flex-direction: column;
  flex: 1 1 auto;
  min-height: 0;
}
.pp-debug-response .pp-resp-bar,
.pp-debug-response .pp-resp-tabs {
  flex: none;
}
/* \u672A\u53D1\u9001\u6001\uFF08\u672C\u5730\u5B9E\u6D4B\u5F62\u6001\uFF09\uFF1A
   \u7A7A\u6001\u56FE display none\u3001\u6587\u6848 margin 10px 0\u3001\u5916\u5C42 padding 20px\u3002
   \u9009\u62E9\u5668\u5E26\u4E0A .pp-debug-split \u63D0\u9AD8\u6743\u91CD\uFF0C\u538B\u8FC7 .pp-debug-split > .pp-pane \u7684 padding: 0\u3002 */
.pp-debug-split > .pp-debug-response .pp-empty {
  padding: calc(var(--sp-4) + var(--sp-1));
}
.pp-debug-response .pp-empty-icon {
  display: none;
}
.pp-debug-response .pp-empty-text {
  margin: calc(var(--sp-2) + var(--sp-1) / 2) 0;
}
.pp-debug-response .pp-debug-tabbody {
  flex: 1 1 auto;
  min-height: 0;
  overflow: auto;
}

/* \u2014\u2014 BodyEditor \u9876\u90E8\u7C7B\u578B\u884C\uFF1A\u7C7B\u578B\u9009\u62E9\u5728\u5DE6\u3001\u52A8\u4F5C\u6309\u94AE\u5728\u53F3\uFF0C\u4E0E\u7F16\u8F91\u5668\u7528\u5206\u9694\u7EBF\u9694\u5F00 \u2014\u2014
   \u7C7B\u578B\u884C padding\uFF1A\u4E0A\u4E0B 12 / \u5DE6\u53F3 8\u3002 */
.pp-body-head {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: var(--sp-2);
  padding: var(--sp-3) var(--sp-2);
  border-bottom: 1px solid var(--border);
}
/* \u884C\u5185\u53EA\u6709\u300C\u7C7B\u578B\u300D\u4E24\u5B57\uFF1A\u4E0D\u5403 .pp-form-label \u7684 104px \u5B9A\u5BBD */
.pp-body-head .pp-form-label {
  width: auto;
}

/* \u2014\u2014 ScriptPanel \u6BCF\u6BB5\u5BB9\u5668\uFF08\u524D\u7F6E / \u540E\u7F6E\uFF09\uFF1A\u5185\u8FB9\u8DDD + \u6BB5\u95F4\u5E95\u90E8\u95F4\u8DDD \u2014\u2014 */
.pp-script-block {
  padding: var(--sp-2) 0;
  margin-bottom: var(--sp-3);
  min-width: 0;
}
.pp-script-block:last-child {
  margin-bottom: 0;
}
/* \u811A\u672C\u6587\u672C\u57DF\u9650\u9AD8\uFF1A\u4E24\u4E2A\u811A\u672C\u6846\u4E0D\u518D\u628A\u300C\u65AD\u8A00/\u7B49\u5F85\u300D\u6BB5\u9876\u51FA\u9996\u5C4F\uFF08resize:vertical \u4ECD\u53EF\u62C9\u5927\uFF09 */
.pp-script-block .pp-textarea {
  max-height: calc(var(--row-h) * 8);
}
/* \u54CD\u5E94 Body \u5185\u7684\u4E8C\u7EA7\u89C6\u56FE\u5207\u6362\uFF08\u7F8E\u5316/\u539F\u6587\uFF09\uFF1A\u6BD4\u4E00\u7EA7\u9875\u7B7E\u5C0F\u4E00\u53F7\uFF0C\u533A\u5206\u5C42\u7EA7 */
.pp-sub-tabs .pp-tab {
  height: var(--ctl-h-sm);
  font-size: var(--fs-13);
}

/* \u2014\u2014 \u54CD\u5E94\u533A\u6807\u9898\u884C\uFF08\u5DE6\u300C\u8FD4\u56DE\u54CD\u5E94\u300D\u6807\u9898 + \u53F3\u300C\u6821\u9A8C\u54CD\u5E94 \u6210\u529F (200)\u300D\u4E0B\u62C9\uFF09\uFF1A
   \u4E24\u7AEF\u5BF9\u9F50\uFF0C\u6807\u9898 16px \u534A\u7C97 \u2014\u2014 */
.pp-resp-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--sp-2);
  min-width: 0;
  margin-bottom: var(--sp-2);
}
.pp-resp-title {
  font-size: var(--fs-16);
  line-height: var(--lh-24);
  font-weight: var(--fw-semibold);
  color: var(--fg-strong);
}

/* \u2014\u2014 \u54CD\u5E94\u72B6\u6001\u6761\uFF1A\u72B6\u6001\u80F6\u56CA\u5728\u5DE6\u3001\u8017\u65F6\u4E0E\u5927\u5C0F\u5C45\u4E2D\u3001\u590D\u5236\u6309\u94AE\u9760\u53F3 \u2014\u2014 */
.pp-resp-bar {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: var(--sp-2);
  min-width: 0;
}
.pp-resp-bar > .pp-pill {
  flex: none;
}
/* \u6700\u540E\u4E00\u4E2A\u5B50\u5143\u7D20\uFF08\u590D\u5236\u6309\u94AE\uFF09\u7528\u81EA\u52A8\u5916\u8FB9\u8DDD\u63A8\u5230\u884C\u5C3E\uFF0C\u7A84\u5BB9\u5668\u6362\u884C\u540E\u4ECD\u8D34\u53F3 */
.pp-resp-bar > :last-child {
  margin-left: auto;
}

/* \u2014\u2014 \u54CD\u5E94\u9875\u7B7E\u6761\uFF1A\u89C2\u611F\u540C .pp-tabs\uFF0C\u4F46\u4E0A\u65B9\u6709\u72B6\u6001\u6761\uFF0C\u9700\u8981\u4E00\u6761\u4E0A\u8FB9\u6846\u628A\u4E24\u8005\u5206\u5F00 \u2014\u2014 */
.pp-resp-tabs {
  display: flex;
  align-items: center;
  gap: var(--sp-1);
  flex-wrap: wrap;
  min-height: var(--ctl-h-lg);
  padding: 0 var(--sp-3);
  background: var(--bg-surface);
  border-top: 1px solid var(--border);
  border-bottom: 1px solid var(--border);
}

/* \u2014\u2014 \u9875\u7B7E\u8BA1\u6570\uFF1A\u5C0F\u53F7\u3001\u6B21\u8981\u8272\u3001\u4E0D\u6362\u884C \u2014\u2014 */
.pp-resp-count {
  flex: none;
  font-size: var(--fs-12);
  color: var(--fg-tertiary);
  white-space: nowrap;
}

/* \u2014\u2014 \u54CD\u5E94 Body \u7684 JSON \u6811\uFF1A\u7B49\u5BBD\u5B57\u4F53\u3001\u6309\u5C42\u7F29\u8FDB\u3001\u8D85\u9AD8\u81EA\u5DF1\u6EDA\u52A8\uFF0814 \u884C\uFF09\u2014\u2014 */
.pp-json-tree {
  margin: 0;
  padding: var(--sp-2);
  font-family: var(--font-mono);
  font-size: var(--fs-12);
  line-height: var(--lh-18);
  color: var(--fg);
  background: var(--bg-subtle);
  border: 1px solid var(--border);
  border-radius: var(--radius-sm);
  max-height: calc(var(--row-h) * 14);
  overflow: auto;
  white-space: pre;
  tab-size: 2;
}

/* \u2014\u2014 teammate \u6536\u5C3E\u8865\u5145\uFF08pages-api / pages-data \u7684\u8BED\u4E49\u7F3A\u53E3\uFF0C\u5747\u4E3A\u5E03\u5C40\u7C7B\uFF09\u2014\u2014 */
/* 240px \u4FA7\u680F\u5185\u7684\u65B0\u5EFA\u8868\u5355\u5BB9\u5668\uFF1A\u5361\u7247 padding \u5728\u7A84\u680F\u91CC\u504F\u6324\uFF0C\u5355\u72EC\u7ED9\u7D27\u51D1\u7248 */
.pp-panel-form {
  margin: var(--sp-2);
  padding: var(--sp-2);
  border: 1px solid var(--border);
  border-radius: var(--radius-ctl);
  background: var(--bg-subtle);
}
/* Mock \u89C4\u5219\u8868\u5217\u5BBD\uFF08\u542F\u7528 / \u5B57\u6BB5 / \u7C7B\u578B / \u89C4\u5219 / \u793A\u4F8B\u503C / \u64CD\u4F5C\uFF09 */
.pp-table-rules {
  table-layout: fixed;
}
.pp-table-rules th:nth-child(1) { width: 44px; }
.pp-table-rules th:nth-child(2) { width: 180px; }
.pp-table-rules th:nth-child(3) { width: 96px; }
.pp-table-rules th:nth-child(4) { width: 110px; }
.pp-table-rules th:nth-child(5) { width: 96px; }
/* doc \u72B6\u6001\u7801\u8868\u5217\u5BBD\uFF08\u72B6\u6001\u7801 / \u540D\u79F0 / \u8BF4\u660E\uFF09 */
.pp-table-status {
  table-layout: fixed;
}
.pp-table-status th:nth-child(1) { width: 120px; }
.pp-table-status th:nth-child(2) { width: 180px; }
/* debug URL \u884C\u4E0B\u65B9\u7684\u5B8C\u6574\u5730\u5740\u884C */
.pp-debug-url-full {
  margin: 0 0 var(--sp-2);
  color: var(--fg-tertiary);
  font-size: var(--fs-12);
  line-height: var(--lh-18);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
/* \u8BBE\u7F6E\u9875\u5206\u7EC4\u5361\uFF0816px \u884C\u8DDD\uFF09 */
.pp-settings-group {
  display: flex;
  flex-direction: column;
  gap: var(--sp-4);
  padding: var(--sp-4);
}
.pp-settings-group-title {
  font-size: var(--fs-14);
  line-height: var(--lh-22);
  font-weight: var(--fw-semibold);
  color: var(--fg-strong);
}
.pp-settings-group-desc {
  margin: 0;
  font-size: var(--fs-14);
  line-height: var(--lh-22);
  color: var(--fg-secondary);
}
/* \u73AF\u5883\u53D8\u91CF\u7C7B\u578B\u5217\uFF08\u53EA\u8BFB\u5C55\u793A\uFF09 */
.pp-env-type {
  font-family: var(--font-mono);
  font-size: var(--fs-12);
  line-height: var(--lh-18);
  color: var(--fg-tertiary);
}
/* Schema \u6811\u6A21\u5F0F\u5B50\u5B57\u6BB5\u7F29\u8FDB\uFF1A\u7528\u5D4C\u5957\u5143\u7D20\u5404\u52A0\u4E00\u7EA7\uFF08\u4E0D\u5F15\u5165\u672A\u5B9A\u4E49\u7684\u81EA\u5B9A\u4E49\u5C5E\u6027\uFF09 */
.pp-schema-indent {
  padding-left: var(--sp-3);
}

/* \u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550
   \u6536\u5C3E\u7C7B\uFF08\u6309\u9875\u5F52\u5C5E\uFF1B\u989C\u8272\u5B57\u53F7\u4E00\u5F8B\u8D70 token\uFF0C
   height \u4E00\u5F8B calc(token) \u6216 token\uFF0Cheights.test \u9010\u884C\u626B\u63CF\uFF09
   \u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550 */

/* \u2014\u2014 \u9AA8\u67B6\uFF1A\u9875\u7B7E\u6761\u6FC0\u6D3B\u6001\u4E0E\u672A\u6FC0\u6D3B\u7AD6\u7EBF \u2014\u2014 */
.pp-tabbar-item {
  position: relative;
}
.pp-tabbar-item[data-active="true"]::before {
  content: "";
  position: absolute;
  left: 0;
  right: 0;
  top: 0;
  height: calc(var(--sp-1) / 2);
  background: var(--accent);
}
.pp-tabbar-item + .pp-tabbar-item::after {
  content: "";
  position: absolute;
  left: 0;
  top: 50%;
  width: 1px;
  height: calc(var(--lh-24));
  background: var(--border-strong);
  transform: translateY(-50%);
}
.pp-tabbar-pin {
  flex: none;
  width: var(--sp-3);
  height: calc(var(--sp-3));
  margin-left: var(--sp-1);
  color: var(--fg-tertiary);
}

/* \u2014\u2014 doc\uFF1A\u53EF\u89C1\u6027\u69FD / \u6807\u7B7E\u80F6\u56CA / \u7F16\u8F91\u5668\u5916\u58F3 \u2014\u2014 */
.pp-doc-visibility {
  flex: none;
  width: 120px;
}
.pp-doc-tag-pop {
  display: flex;
  flex-wrap: wrap;
  gap: var(--sp-2);
  padding: var(--sp-2);
}
.pp-doc-tag-chip {
  display: inline-flex;
  align-items: center;
  height: var(--pill-h);
  padding: 0 var(--sp-2);
  font-size: var(--fs-12);
  line-height: var(--lh-18);
  border: 1px solid var(--border-strong);
  border-radius: var(--radius-pill);
}
.pp-editor-shell {
  display: flex;
  flex-direction: column;
  height: 100%;
  min-height: 0;
  border: 1px solid var(--border);
  border-radius: var(--radius-lg);
  overflow: hidden;
}
.pp-editor-toolbar {
  display: flex;
  align-items: center;
  gap: var(--sp-1);
  height: var(--ctl-h-lg);
  padding: 0 var(--sp-2);
  border-bottom: 1px solid var(--border);
}
.pp-editor-status {
  display: flex;
  justify-content: flex-end;
  align-items: center;
  height: var(--ctl-h);
  padding: 0 var(--ctl-pad-x-sm);
  font-size: var(--fs-12);
  line-height: var(--lh-18);
  color: var(--fg-tertiary);
  border-top: 1px solid var(--border);
}

/* \u2014\u2014 debug\uFF1AURL \u80F6\u56CA\u884C\uFF08\u65B0\u7248\u5B9E\u6D4B\uFF09\u2014\u2014
   height 32 / padding 4 / gap 4 / radius 8 / bg --bg-subtle / border 1px /
   transition border-color .2s\uFF1Bhover \u8FB9\u6846\u6362 --border-strong\uFF1B\u805A\u7126\u6362 --accent \u4E14\u5E95\u8272\u8F6C\u767D\u3002 */
.pp-url-bar {
  display: flex;
  align-items: center;
  gap: var(--sp-1);
  height: var(--ctl-h);
  padding: var(--sp-1);
  background: var(--bg-subtle);
  border: 1px solid var(--border);
  border-radius: var(--radius-card);
  transition: border-color 0.2s ease-in-out;
}
.pp-url-bar:hover {
  border-color: var(--border-strong);
}
.pp-url-bar[data-focused="true"] {
  border-color: var(--accent);
  background: var(--bg-surface);
}
/* \u8BF7\u6C42\u884C\u4E0B\u65B9\u7684\u5B9E\u9645\u5730\u5740\uFF1A\u5355\u884C\u3001\u6B21\u8981\u8272\u3001\u8D85\u957F\u7701\u7565\uFF0C\u4E0D\u518D\u5355\u72EC\u5360\u4E00\u5F20\u5361 */
.pp-debug-url-full {
  margin: 0;
  font-family: var(--font-mono);
  font-size: var(--fs-12);
  line-height: var(--lh-18);
  color: var(--fg-tertiary);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.pp-response-bar {
  display: flex;
  align-items: center;
  gap: var(--sp-2);
  min-height: var(--ctl-h);
  padding: 0 var(--sp-2);
  border-bottom: 1px solid var(--border);
}
.pp-json-viewer-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: var(--hit);
  height: var(--hit);
  border-radius: var(--ctl-radius);
  color: var(--fg-secondary);
}
.pp-dashline {
  box-sizing: border-box;
  width: 100%;
  height: 1px;
  margin: var(--sp-2) 0;
  border-top: 1px dashed var(--border);
}

/* \u2014\u2014 mock\uFF1A\u793A\u4F8B\u5165\u53E3 / \u7A7A\u6001 / \u884C\u5185\u52A8\u4F5C \u2014\u2014 */
.pp-mock-code {
  display: inline-flex;
  align-items: center;
  height: var(--ctl-h);
  color: var(--accent);
  background: transparent;
  border: none;
  cursor: pointer;
}
.pp-mock-empty {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: var(--ctl-h-lg) 0;
}
.pp-mock-row-action {
  display: none;
}
.pp-table tbody tr:hover .pp-mock-row-action {
  display: inline-flex;
}

/* \u2014\u2014 schema\uFF1A\u8868\u5355\u533A\u5757 / \u7070\u5E95\u6587\u6863\u5757 / \u8BA1\u6570\u80F6\u56CA \u2014\u2014 */
.pp-form-block {
  margin-bottom: var(--sp-5);
}
.pp-form-block-title {
  margin-bottom: var(--sp-5);
  font-size: var(--fs-16);
  line-height: var(--lh-22);
  font-weight: var(--fw-medium);
  color: var(--fg-strong);
}
.pp-form-block-subtitle {
  margin-bottom: var(--sp-1);
  font-size: var(--fs-14);
  line-height: var(--lh-22);
  color: var(--fg);
}
.pp-form-block-desc {
  font-size: var(--fs-12);
  line-height: var(--lh-18);
  color: var(--fg-secondary);
}
.pp-field-filled {
  min-height: calc(var(--row-h) + var(--sp-3));
  padding: var(--sp-2) var(--sp-3);
  background: var(--bg-subtle);
  border-color: transparent;
}
.pp-doc-block {
  display: flex;
  flex-direction: column;
  gap: var(--sp-4);
  padding: var(--sp-4);
  background: var(--bg-subtle);
  border-radius: var(--radius-card);
}
.pp-chip {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-width: var(--sp-4);
  min-height: calc(var(--sp-4));
  padding: 0 var(--sp-1);
  margin-left: var(--sp-1);
  font-size: var(--fs-12);
  line-height: var(--lh-18);
  border-radius: var(--radius-pill);
  background: var(--bg-hover);
}
.pp-popover-edit {
  position: absolute;
  top: var(--sp-1);
  right: var(--sp-1);
  width: var(--sp-5);
  height: calc(var(--sp-5));
  border-radius: var(--radius-sm);
}

/* \u2014\u2014 env\uFF1A\u73AF\u5883\u6761\u76EE / \u8272\u5757 / \u524D\u7F6E URL \u884C \u2014\u2014 */
.pp-env-menu-item {
  display: flex;
  align-items: center;
  gap: var(--sp-1);
  height: var(--ctl-h);
  padding: var(--sp-1) var(--sp-2) var(--sp-1) var(--sp-1);
  border-radius: var(--radius-ctl);
  cursor: pointer;
}
.pp-env-menu-item[data-active="true"] {
  color: var(--accent);
  background: var(--bg-selected);
}
.pp-env-menu-action {
  display: none;
  align-items: center;
  justify-content: center;
  width: var(--hit);
  height: var(--hit);
  border-radius: var(--radius-sm);
}
.pp-env-menu-item:hover .pp-env-menu-action {
  display: inline-flex;
}
.pp-color-swatches {
  display: grid;
  grid-template-columns: repeat(auto-fill, var(--ctl-h));
  gap: var(--sp-3);
}
.pp-color-swatch {
  display: flex;
  align-items: center;
  justify-content: center;
  width: var(--ctl-h);
  height: var(--ctl-h);
  border-radius: var(--radius-pill);
}
.pp-server-row {
  display: flex;
  align-items: center;
  font-size: var(--fs-14);
  line-height: var(--lh-22);
}
.pp-server-sep {
  padding: 0;
  text-align: center;
  pointer-events: none;
}
.pp-env-tag {
  margin-right: var(--sp-1);
  cursor: pointer;
}

/* \u2014\u2014 history\uFF1A\u4E0A\u4E0B\u5206\u680F / \u9AD8\u4EAE\u5757 \u2014\u2014 */
.pp-split-pane {
  display: flex;
  flex-direction: column;
  min-height: 0;
  border-top: 1px solid var(--border);
}
.pp-split-mask {
  flex: none;
  height: calc(var(--sp-2));
  background: var(--bg-subtle);
  cursor: row-resize;
}
.pp-split-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: var(--hit);
  height: var(--hit);
  border-radius: var(--ctl-radius);
  color: var(--fg-tertiary);
}
.pp-history-actions {
  display: inline-flex;
  align-items: center;
  gap: var(--sp-1);
}
.pp-highlight-block {
  padding: var(--sp-2) var(--sp-3);
  border-radius: var(--radius-ctl);
  background: var(--bg-subtle);
}

/* \u2014\u2014 test / \u62A5\u544A\uFF1A\u5DE5\u5177\u6761 / \u5355\u5143\u683C / \u7A7A\u6001\u73AF / \u72B6\u6001\u80F6\u56CA \u2014\u2014 */
.pp-table-toolbar {
  display: flex;
  align-items: center;
  gap: var(--sp-2);
  height: var(--toolbar-h);
  padding: 0 var(--sp-2);
  border-bottom: 1px solid var(--border);
}
.pp-table-search {
  flex: none;
  width: 216px;
}
.pp-table-filter {
  flex: none;
  width: 148px;
}
.pp-cell-title {
  font-size: var(--fs-14);
  line-height: var(--lh-22);
  color: var(--fg);
}
.pp-cell-desc {
  font-size: var(--fs-12);
  line-height: var(--lh-18);
  color: var(--fg-tertiary);
}
.pp-vdivider {
  flex: none;
  width: 1px;
  height: calc(var(--sp-3));
  background: var(--border);
}
.pp-empty-ring {
  display: flex;
  align-items: center;
  justify-content: center;
  width: var(--ctl-h-lg);
  height: var(--ctl-h-lg);
  border: 2px solid var(--border);
  border-radius: var(--radius-pill);
}
.pp-status-running {
  color: var(--info);
  border-color: var(--info);
}
.pp-status-success {
  color: var(--success);
  border-color: var(--success);
}
.pp-status-fail {
  color: var(--error);
  border-color: var(--error);
}
.pp-status-pause {
  color: var(--fg-tertiary);
  border-color: var(--border-strong);
}
.pp-modal-shell {
  display: flex;
  flex-direction: column;
  gap: var(--sp-3);
}
.pp-modal-head {
  display: flex;
  align-items: center;
  gap: var(--sp-2);
  height: var(--ctl-h-lg);
}
.pp-modal-strip {
  display: flex;
  gap: var(--sp-2);
  padding: var(--sp-2);
  border-radius: var(--radius-ctl);
  background: var(--bg-subtle);
}
.pp-flow-block {
  display: flex;
  flex-direction: column;
  gap: var(--sp-2);
  padding: var(--sp-3);
  border: 1px solid var(--border);
  border-radius: var(--radius-card);
}

/* \u2014\u2014 import\uFF1A\u6A21\u5F0F\u5361 / \u9884\u89C8\u6811 / \u7ED3\u679C\u5757 \u2014\u2014 */
.pp-mode-card {
  display: flex;
  flex-direction: column;
  gap: var(--sp-1);
  padding: var(--sp-3);
  border: 1px solid var(--border-strong);
  border-radius: var(--radius-lg);
  cursor: pointer;
}
.pp-mode-label {
  font-size: var(--fs-14);
  line-height: var(--lh-22);
  font-weight: var(--fw-semibold);
  color: var(--fg);
}
.pp-mode-divider {
  height: 1px;
  background: var(--border);
}
.pp-preview-tree {
  display: flex;
  flex-direction: column;
  gap: var(--sp-1);
  max-height: calc(var(--row-h) * 14);
  overflow: auto;
}
.pp-preview-search {
  flex: none;
  width: 216px;
}
.pp-import-result {
  display: flex;
  flex-direction: column;
  gap: var(--sp-2);
  padding: var(--sp-3);
  border: 1px solid var(--border);
  border-radius: var(--radius-card);
  background: var(--bg-subtle);
}
.pp-format-row {
  display: flex;
  align-items: center;
  gap: var(--sp-2);
  height: var(--ctl-h);
  padding: 0 var(--sp-2);
  border-radius: var(--radius-ctl);
  cursor: pointer;
}

/* \u2014\u2014 flow\uFF1A\u9875\u7B7E\u6761 / CLI \u5757 / \u63D0\u793A\u5217\u8868 / \u62D6\u62FD\u628A\u624B \u2014\u2014 */
.pp-flow-tabbar {
  display: flex;
  align-items: center;
  gap: var(--sp-1);
  height: var(--tabbar-lg);
  border-bottom: 1px solid var(--border);
}
.pp-flow-tab {
  display: inline-flex;
  align-items: center;
  min-width: 76px;
  height: var(--ctl-h);
  padding: 0 var(--sp-3);
  border-radius: var(--radius-ctl);
  font-size: var(--fs-14);
  line-height: var(--lh-22);
  color: var(--fg-secondary);
  cursor: pointer;
}
.pp-cli-block {
  position: relative;
  padding: var(--sp-2) var(--sp-3);
  padding-right: calc(var(--sp-3) + var(--hit));
  border-radius: var(--radius-ctl);
  background: var(--bg-subtle);
}
.pp-cli-copy {
  position: absolute;
  top: var(--sp-1);
  right: var(--sp-1);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: var(--hit);
  height: var(--hit);
  border-radius: var(--ctl-radius);
  color: var(--fg-tertiary);
}
.pp-tips-list {
  display: flex;
  flex-direction: column;
  gap: var(--sp-1);
  padding-left: var(--sp-4);
}
.pp-drag-handle {
  flex: none;
  width: var(--sp-3);
  height: calc(var(--sp-4));
  cursor: grab;
  color: var(--fg-tertiary);
}
.pp-form-panel {
  display: flex;
  flex-direction: column;
  gap: var(--sp-3);
  padding: var(--sp-3);
  border: 1px solid var(--border);
  border-radius: var(--radius-card);
}

/* \u2014\u2014 search\uFF1A\u5386\u53F2 / \u7CBE\u786E\u5339\u914D \u2014\u2014 */
.pp-search-history {
  display: flex;
  flex-direction: column;
  gap: var(--sp-1);
}
.pp-search-history-sep {
  height: 1px;
  background: var(--border);
}
.pp-search-exact {
  font-size: var(--fs-12);
  line-height: var(--lh-18);
  color: var(--accent);
}

/* \u2014\u2014 settings\uFF1A\u5DE6\u4FA7\u83DC\u5355 / \u5217\u8868\u884C / \u5371\u9669\u884C / \u786E\u8BA4\u8F93\u5165 \u2014\u2014 */
.pp-settings-layout {
  display: grid;
  grid-template-columns: 200px minmax(0, 1fr);
  gap: var(--sp-4);
  min-height: 0;
}
.pp-settings-menu {
  display: flex;
  flex-direction: column;
  gap: var(--sp-1);
}
.pp-settings-menu-item {
  display: flex;
  align-items: center;
  height: var(--ctl-h);
  padding: 0 var(--sp-2);
  border-radius: var(--radius-ctl);
  font-size: var(--fs-14);
  line-height: var(--lh-22);
  color: var(--fg-secondary);
  cursor: pointer;
}
.pp-settings-menu-item[data-active="true"] {
  color: var(--accent);
  background: var(--bg-selected);
}
.pp-settings-menu-sub {
  padding-left: var(--sp-5);
  font-size: var(--fs-13);
  line-height: var(--lh-20);
  color: var(--fg-tertiary);
}
.pp-settings-list {
  display: flex;
  flex-direction: column;
  max-height: calc(var(--row-h) * 11);
  overflow: auto;
  border: 1px solid var(--border);
  border-radius: var(--radius-card);
}
.pp-settings-list-item {
  display: flex;
  align-items: center;
  gap: var(--sp-2);
  min-height: var(--row-h);
  padding: var(--sp-1) var(--sp-3);
}
.pp-settings-name {
  font-size: var(--fs-14);
  line-height: var(--lh-22);
  color: var(--fg);
}
.pp-settings-sub {
  font-size: var(--fs-12);
  line-height: var(--lh-18);
  color: var(--fg-tertiary);
}
.pp-row-action {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: var(--hit);
  height: var(--hit);
  border-radius: var(--ctl-radius);
  color: var(--fg-secondary);
}
.pp-alert {
  display: flex;
  gap: var(--sp-2);
  padding: var(--sp-2) var(--sp-3);
  border-radius: var(--radius-ctl);
  background: var(--bg-subtle);
  font-size: var(--fs-13);
  line-height: var(--lh-20);
  color: var(--fg-secondary);
}
.pp-danger-row {
  color: var(--error);
}
.pp-confirm-input {
  width: 200px;
}

/* ===== \u7A84\u5BB9\u5668\u964D\u7EA7\uFF08\u653E\u5728\u6587\u4EF6\u672B\u5C3E\uFF0C\u4FDD\u8BC1\u8986\u76D6\u524D\u9762\u7684\u57FA\u7840\u89C4\u5219\uFF09=====
   \u7528\u5BB9\u5668\u67E5\u8BE2\u800C\u975E\u89C6\u53E3\u67E5\u8BE2\u2014\u2014DSH \u5BBF\u4E3B\u4FA7\u680F\u5BBD\u5EA6\u4E0E\u6D4F\u89C8\u5668\u89C6\u53E3\u65E0\u5173\u3002
   \u7A84\u5BB9\u5668\u964D\u7EA7\uFF1A\u5E38\u9A7B\u4FA7\u680F\u5217\u5DF2\u5220\u9664\uFF0C\u53EA\u5269\u300C\u56FE\u6807\u8F68 + \u9875\u9762\u5DE6\u9762\u677F 270 + \u4E3B\u533A\u300D\u3002
   \u5BBF\u4E3B\u4FA7\u680F\u7EA6 720px \u65F6\uFF0C270 \u7684\u9875\u9762\u5DE6\u9762\u677F\u4ECD\u5360 37%\uFF0C\u6545\u5728 <820px \u65F6\u628A\u5B83\u6536\u6210 200px\uFF0C
   \u4E3B\u533A\u62FF\u56DE 70px\uFF1B12 \u6761\u8DEF\u7531\u8D70 rail \u6D6E\u5C42\uFF0C\u4E0D\u53D7\u5F71\u54CD\u3002 */
@container ppshell (max-width: 820px) {
  .pp-main-v2 .pp-panel {
    width: 200px;
  }
  .pp-split,
  .pp-env-layout,
  .pp-debug-layout,
  .pp-flow-layout,
  .pp-mock-layout,
  .pp-io-layout {
    grid-template-columns: 200px minmax(0, 1fr);
  }
}



/* \u2014\u2014 \u7A84\u5BB9\u5668 further \u964D\u5BC6\u5EA6 \u2014\u2014 */
/* \u2264520px\uFF1A\u53C2\u6570\u8868\u300C\u63CF\u8FF0\u300D\u5217\u8BA9\u4F4D\uFF086 \u5217\u8868\u5728\u6B64\u5BBD\u5EA6\u4E0B\u63CF\u8FF0\u5217\u57FA\u672C\u6EDA\u4E0D\u5230\uFF09\uFF0C\u8C03\u8BD5\u53F0\u9875\u7B7E\u4F53\u5185\u751F\u6548 */
@container ppmain (max-width: 520px) {
  .pp-debug-tabbody .pp-table[data-param-table] [data-col="description"] {
    display: none;
  }
}
/* \u2264480px\uFF1A\u9875\u7B7E\u5DE6\u53F3\u5185\u8FB9\u8DDD 12\u21928px\uFF0C6 \u4E2A\u9875\u7B7E\u5728 400px \u6863\u66F4\u5BB9\u6613\u5355\u884C */
@container ppmain (max-width: 480px) {
  .pp-tab {
    padding: 0 var(--sp-2);
  }
}

/* \u2014\u2014 \u53F3\u952E\u83DC\u5355\uFF08components/ContextMenu.jsx\uFF09\uFF1A\u9762\u677F\u4F53\u590D\u7528 .pp-menu / .pp-menu-item \u65E2\u6709\u7C7B\uFF0C
   \u4EC5\u8865\u5C42\u7EA7\uFF08\u53F3\u952E\u83DC\u5355\u8981\u76D6\u8FC7\u4E09\u7EA7\u7EA7\u8054\u83DC\u5355\uFF09\u4E0E\u5371\u9669\u9879\u524D\u666F\u8272\uFF1B\u9879\u9AD8\u7EE7\u627F --menu-item-h\uFF0C\u65E0\u65B0\u88F8\u5C3A\u5BF8\u3002 */
.pp-ctx-menu {
  z-index: calc(var(--z-menu) + 3);
}
.pp-menu-item.pp-menu-item-danger {
  color: var(--error);
}
.pp-menu-item.pp-menu-item-danger:hover,
.pp-menu-item.pp-menu-item-danger:focus-visible {
  color: var(--error);
}
/* \u2014\u2014 \u6811\u62D6\u62FD\u843D\u70B9\u63D0\u793A\uFF08FolderTree data-drop\uFF09\uFF1A\u53EA\u53D8\u6587\u5B57\u8272\u4E0E\u5B57\u91CD\uFF0C\u4E0D\u53D8\u5E03\u5C40\uFF08\u6811 hover \u540C\u7EAA\u5F8B\uFF09\u3002 */
.pp-tree-row[data-drop="true"] {
  color: var(--accent);
  font-weight: var(--fw-medium);
}

/* \u2014\u2014 \u4F1A\u8BDD\u6C14\u6CE1\u91CC\u7684\u63A5\u53E3\u5F15\u7528 chip\uFF08EndpointSource.js \u7684 EndpointReference\uFF09\u2014\u2014
   \u6C14\u6CE1\u5728\u5BBF\u4E3B\u4F1A\u8BDD DOM \u91CC\uFF0C\u4E0D\u5728 .pp-scope \u4F5C\u7528\u57DF\u5185\uFF0C\u5BBF\u4E3B token \u53D6\u4E0D\u5230\uFF0C
   \u6240\u4EE5 token \u81EA\u5E26\u5728\u7C7B\u4E0A\uFF1B\u9AD8\u5EA6\u4E0D\u5199 height\uFF08\u884C\u5185\u5143\u7D20\u968F\u6587\u5B57\u884C\u9AD8\u81EA\u9002\u5E94\uFF0Cheights \u7EAA\u5F8B 0 \u8FDD\u89C4\uFF09\u3002 */
.pp-ref-chip {
  --ref-ink: #6172f3;
  --ref-ink-soft: rgba(97, 114, 243, 0.10);
  --ref-border: rgba(97, 114, 243, 0.28);
  --ref-fs: 12px;
  display: inline-flex;
  align-items: center;
  gap: 4px;
  vertical-align: middle;
  margin: 0 2px;
  padding: 1px 8px;
  border: 1px solid var(--ref-border);
  border-radius: 999px;
  background: var(--ref-ink-soft);
  color: var(--ref-ink);
  font-size: var(--ref-fs);
  line-height: 18px;
  max-width: 320px;
  white-space: nowrap;
}
.pp-ref-chip[role="button"] {
  cursor: pointer;
}
.pp-ref-chip-label {
  overflow: hidden;
  text-overflow: ellipsis;
}

/* \u2014\u2014 \u63A5\u53E3\u884C\u7684 @ \u5F15\u7528\u6807\u8BC6\uFF08FolderTree / overview \u6700\u8FD1\u63A5\u53E3 / search \u63A5\u53E3\u7EC4\uFF09\u2014\u2014
   \u540D\u79F0\u524D\u7684\u53EF\u70B9 @\uFF1A\u5355\u51FB\u628A\u8BE5\u63A5\u53E3\u4F5C\u4E3A\u84DD\u8272\u5F15\u7528 chip \u63D2\u8FDB\u4F1A\u8BDD\u8F93\u5165\u6846\uFF08EndpointInsert.js\uFF09\u3002
   \u9ED8\u8BA4\u5F31\u5316\uFF08\u4E09\u7EA7\u524D\u666F\u8272\uFF09\uFF0C\u60AC\u505C\u70B9\u4EAE accent\uFF1B\u884C\u5185\u5143\u7D20\u4E0D\u5199 height\uFF08heights \u7EAA\u5F8B\uFF09\u3002 */
.pp-ep-at {
  color: var(--fg-tertiary);
  cursor: pointer;
  padding: 0 var(--sp-1);
  font-family: var(--font-mono);
  user-select: none;
  flex-shrink: 0;
}
.pp-ep-at:hover,
.pp-ep-at:focus-visible {
  color: var(--accent);
}
`;

// src/client/pages/overview.jsx
var import_react7 = __toESM(require("react"), 1);

// src/client/pages/theme.js
var THEME_KEY2 = "postapi.settings.theme";
var LOCALE_KEY = "postapi.settings.locale";
function readTheme() {
  try {
    return typeof localStorage !== "undefined" ? localStorage.getItem(THEME_KEY2) || "light" : "light";
  } catch {
    return "light";
  }
}
function saveTheme(value) {
  try {
    localStorage.setItem(THEME_KEY2, value);
  } catch {
  }
}
function readLocale() {
  try {
    return typeof localStorage !== "undefined" ? localStorage.getItem(LOCALE_KEY) || "zh-CN" : "zh-CN";
  } catch {
    return "zh-CN";
  }
}
function saveLocale(value) {
  try {
    localStorage.setItem(LOCALE_KEY, value);
  } catch {
  }
}
function applyTheme(el) {
  if (el) el.setAttribute("data-theme", readTheme());
}

// src/client/pages/components/EmptyState.jsx
var import_react5 = require("react");
var EMPTY_ICONS = {
  box: ["M4 8.5L12 4l8 4.5v7L12 20l-8-4.5z", "M12 12l8-4.5", "M12 12v8", "M12 12L4 7.5"],
  search: ["M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14z", "M20 20l-4.2-4.2"],
  file: ["M6 3h8l4 4v14H6z", "M14 3v4h4"]
};
function EmptyIcon({ name = "box" }) {
  const paths = EMPTY_ICONS[name] || EMPTY_ICONS.box;
  return (0, import_react5.createElement)("svg", {
    viewBox: "0 0 24 24",
    width: 28,
    height: 28,
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.4,
    strokeLinecap: "round",
    strokeLinejoin: "round",
    "aria-hidden": true,
    className: "pp-empty-icon"
  }, paths.map((d, i) => (0, import_react5.createElement)("path", { key: i, d })));
}
function EmptyState({ text = "\u6682\u65E0\u6570\u636E", hint = "", icon = "box", action = null }) {
  const node = action ? action.href ? (0, import_react5.createElement)("a", { className: "pp-btn pp-btn-sm pp-btn-primary", href: action.href }, action.label) : (0, import_react5.createElement)("button", {
    type: "button",
    className: "pp-btn pp-btn-sm pp-btn-primary",
    onClick: action.onClick
  }, action.label) : null;
  return (0, import_react5.createElement)(
    "div",
    { className: "pp-empty" },
    icon ? (0, import_react5.createElement)(EmptyIcon, { name: icon }) : null,
    (0, import_react5.createElement)("div", { className: "pp-empty-text" }, text),
    hint ? (0, import_react5.createElement)("div", { className: "pp-meta" }, hint) : null,
    node ? (0, import_react5.createElement)("div", { className: "pp-empty-action" }, node) : null
  );
}

// src/client/pages/components/ContextMenu.jsx
var import_react6 = require("react");
var EST_ITEM_H = 32;
var EST_SEP_H = 9;
var EST_WIDTH = 200;
function estimateMenuSize(items) {
  const list = Array.isArray(items) ? items : [];
  let rows = 0;
  let seps = 0;
  for (const item of list) {
    if (item && item.divider) seps += 1;
    else rows += 1;
  }
  return { width: EST_WIDTH, height: rows * EST_ITEM_H + seps * EST_SEP_H };
}
function flipPosition(x, y, width, height) {
  const vw = typeof window !== "undefined" && Number.isFinite(window.innerWidth) ? window.innerWidth : 0;
  const vh = typeof window !== "undefined" && Number.isFinite(window.innerHeight) ? window.innerHeight : 0;
  let left = Number(x) || 0;
  let top = Number(y) || 0;
  if (vw > 0 && left + width > vw && left - width >= 0) left -= width;
  if (vh > 0 && top + height > vh && top - height >= 0) top -= height;
  if (left < 0) left = 0;
  if (top < 0) top = 0;
  return { left, top };
}
function ContextMenu({ x, y, items, onClose }) {
  const rootRef = (0, import_react6.useRef)(null);
  const list = Array.isArray(items) ? items.filter(Boolean) : [];
  (0, import_react6.useEffect)(() => {
    if (typeof document === "undefined") return void 0;
    const close = () => {
      if (typeof onClose === "function") onClose();
    };
    const onDocClick = (e) => {
      const el = rootRef.current;
      if (el && e && typeof el.contains === "function" && el.contains(e.target)) return;
      close();
    };
    const onKey = (e) => {
      if (e && e.key === "Escape") close();
    };
    const onReflow = () => close();
    document.addEventListener("click", onDocClick);
    document.addEventListener("keydown", onKey);
    if (typeof window !== "undefined") {
      window.addEventListener("resize", onReflow);
      window.addEventListener("scroll", onReflow, true);
    }
    return () => {
      document.removeEventListener("click", onDocClick);
      document.removeEventListener("keydown", onKey);
      if (typeof window !== "undefined") {
        window.removeEventListener("resize", onReflow);
        window.removeEventListener("scroll", onReflow, true);
      }
    };
  }, [onClose]);
  const size = estimateMenuSize(list);
  const pos = flipPosition(x, y, size.width, size.height);
  return /* @__PURE__ */ (0, import_react.createElement)("div", { className: "pp-menu pp-ctx-menu", role: "menu", "data-ctx-menu": "true", ref: rootRef, style: { left: pos.left, top: pos.top } }, list.map((item, i) => item && item.divider ? /* @__PURE__ */ (0, import_react.createElement)("div", { key: i, className: "pp-menu-sep", role: "separator" }) : /* @__PURE__ */ (0, import_react.createElement)(
    "button",
    {
      key: i,
      type: "button",
      role: "menuitem",
      className: "pp-menu-item" + (item && item.danger ? " pp-menu-item-danger" : ""),
      disabled: item && item.disabled ? true : void 0,
      onClick: () => {
        if (item && typeof item.onClick === "function") item.onClick();
        if (typeof onClose === "function") onClose();
      }
    },
    /* @__PURE__ */ (0, import_react.createElement)("span", { className: "pp-menu-label" }, item && item.label != null ? item.label : "")
  )));
}

// src/client/shell/EndpointInsert.js
function composerBridge() {
  if (typeof window === "undefined") return void 0;
  const bridge = window.__postapiComposer;
  if (!bridge || typeof bridge.sessionId !== "string" || bridge.sessionId === "") return void 0;
  if (!bridge.inputActions || typeof bridge.inputActions.captureInsertion !== "function") return void 0;
  return bridge;
}
function sessionsFace() {
  if (typeof window === "undefined") return void 0;
  const sessions = window.__postapiSessions;
  return sessions && typeof sessions.scope === "function" ? sessions : void 0;
}
function insertEndpointReference(item) {
  const bridge = composerBridge();
  if (!bridge) return { ok: false, reason: "no-composer" };
  const sessions = sessionsFace();
  const actx = sessions ? sessions.scope(bridge.sessionId) : void 0;
  if (!actx || typeof actx.bail !== "function") return { ok: false, reason: "no-scope" };
  const ref = makeEndpointRef(item);
  const payload = readEndpointRef(ref);
  if (!payload) return { ok: false, reason: "bad-item" };
  let span;
  try {
    span = bridge.inputActions.captureInsertion();
  } catch {
    return { ok: false, reason: "no-span" };
  }
  const reference = {
    source: "postapi",
    ref,
    label: payload.n || payload.e,
    appearance: "file",
    clipboardText: endpointMention(payload)
  };
  try {
    const applied = actx.bail(actx, "slash/input-insert-reference", { reference, span }) === true;
    return applied ? { ok: true } : { ok: false, reason: "refused" };
  } catch {
    return { ok: false, reason: "emit-failed" };
  }
}
function endpointAtClickHandler(item) {
  return (event) => {
    if (event && typeof event.stopPropagation === "function") event.stopPropagation();
    if (event && event.preventDefault) event.preventDefault();
    const result = insertEndpointReference(item);
    if (!result.ok) {
      console.warn("[dsh-postapi] \u63A5\u53E3\u5F15\u7528\u672A\u63D2\u5165\uFF08" + (result.reason || "unknown") + "\uFF09\uFF1A\u9700\u5F53\u524D\u6709\u53EF\u89C1\u4F1A\u8BDD\u8F93\u5165\u6846");
    }
    return result;
  };
}

// src/client/pages/overview.jsx
(window.__postapiQueue = window.__postapiQueue || []).push(["overview", OverviewPage]);
var MOCK_PROJECTS = [
  { id: "proj_sample01", name: "\u793A\u4F8B\u9879\u76EE A", updatedAt: "2026-11-17T10:20:00.000Z" },
  { id: "proj_sample02", name: "\u793A\u4F8B\u9879\u76EE B", updatedAt: "2026-11-16T18:40:00.000Z" }
];
var MOCK_PROJECT = {
  id: "proj_sample01",
  name: "\u793A\u4F8B\u9879\u76EE A",
  environments: [{ id: "env_dev", name: "\u5F00\u53D1\u73AF\u5883" }, { id: "env_prod", name: "\u751F\u4EA7\u73AF\u5883" }],
  endpoints: [
    { id: "ep_1001", name: "\u67E5\u8BE2\u8BA2\u5355\u5217\u8868", method: "GET", url: "/api/v1/orders", updatedAt: "2026-11-17T10:20:00.000Z" },
    { id: "ep_1002", name: "\u521B\u5EFA\u8BA2\u5355", method: "POST", url: "/api/v1/orders", updatedAt: "2026-11-17T09:05:00.000Z" },
    { id: "ep_1003", name: "\u53D6\u6D88\u8BA2\u5355", method: "DELETE", url: "/api/v1/orders/{orderId}", updatedAt: "2026-11-16T21:30:00.000Z" }
  ],
  schemas: [],
  testCases: [],
  testScenarios: []
};
var RECENT_LIMIT = 5;
function fmtTime(iso) {
  if (!iso) return "-";
  return String(iso).slice(0, 16).replace("T", " ");
}
function projectCards(projects) {
  return (Array.isArray(projects) ? projects : []).map((p) => ({
    id: p.id,
    name: p.name || p.id,
    updatedAt: p.updatedAt || "",
    endpointCount: Array.isArray(p.endpoints) ? p.endpoints.length : p.endpointCount
  }));
}
function recentEndpoints(project, limit = RECENT_LIMIT) {
  const list = Array.isArray(project && project.endpoints) ? project.endpoints.slice() : [];
  list.sort((a, b) => String(b.updatedAt || "").localeCompare(String(a.updatedAt || "")));
  return list.slice(0, limit);
}
function overviewStats(projects, project) {
  const list = Array.isArray(projects) ? projects : [];
  const endpoints = Array.isArray(project && project.endpoints) ? project.endpoints : [];
  const envs = Array.isArray(project && project.environments) ? project.environments : [];
  let latest = "";
  for (const item of endpoints.concat(list)) {
    const at = item && item.updatedAt ? String(item.updatedAt) : "";
    if (at && at > latest) latest = at;
  }
  return {
    projectCount: list.length,
    endpointCount: endpoints.length,
    envCount: envs.length,
    latestUpdated: latest
  };
}
function moduleCounts(project) {
  const endpoints = Array.isArray(project && project.endpoints) ? project.endpoints : [];
  const schemas = Array.isArray(project && project.schemas) ? project.schemas : [];
  return {
    endpointCount: endpoints.length,
    docsCount: endpoints.length,
    schemaCount: schemas.length
  };
}
function caseCounts(project) {
  const cases = Array.isArray(project && project.testCases) ? project.testCases : [];
  const scenarios = Array.isArray(project && project.testScenarios) ? project.testScenarios : [];
  return {
    caseCount: cases.length,
    scenarioCount: scenarios.length
  };
}
function errText(err) {
  return err && err.message ? err.message : String(err);
}
var SHORTCUTS = [
  { hash: "#/debug", label: "\u8C03\u8BD5\u53D1\u9001" },
  { hash: "#/doc", label: "\u63A5\u53E3\u6587\u6863" },
  { hash: "#/env", label: "\u73AF\u5883\u4E0E\u53D8\u91CF" },
  { hash: "#/test", label: "\u81EA\u52A8\u5316\u6D4B\u8BD5" }
];
var ACTIONS = [
  { key: "shareDoc", label: "\u5206\u4EAB\u6587\u6863", hash: "#/doc" },
  { key: "docSite", label: "\u53D1\u5E03\u6587\u6863\u7AD9", hash: "#/doc" },
  { key: "generateCode", label: "\u751F\u6210\u4EE3\u7801", hash: "#/import" },
  { key: "import", label: "\u5BFC\u5165\u6570\u636E", hash: "#/import" },
  { key: "export", label: "\u5BFC\u51FA\u6570\u636E", hash: "#/import" },
  { key: "more", label: "\u66F4\u591A\u8BBE\u7F6E", hash: "#/settings" }
];
var FEATURE_CARDS = [
  { key: "share", title: "\u5206\u4EAB\u5217\u8868", info: "\u5C06\u63A5\u53E3\u6587\u6863\u4EE5 URL \u5F62\u5F0F\u5206\u4EAB\u51FA\u53BB\uFF0C\u65B9\u4FBF\u5916\u90E8\u56E2\u961F\u5728\u7EBF\u67E5\u770B", action: "\u65B0\u5EFA\u5206\u4EAB", hash: "#/doc" },
  { key: "autoImport", title: "\u81EA\u52A8\u5BFC\u5165", info: "\u81EA\u52A8\u5C06 OpenAPI\uFF08Swagger\uFF09\u6216 apiDoc \u683C\u5F0F\u7684\u5728\u7EBF URL \u63A5\u53E3\u6570\u636E\u5B9A\u65F6\u5BFC\u5165", action: "\u7ACB\u5373\u5BFC\u5165", hash: "#/import" },
  { key: "codegen", title: "\u4EE3\u7801\u751F\u6210", info: "\u6839\u636E\u63A5\u53E3 / \u6A21\u578B\u5B9A\u4E49\uFF0C\u81EA\u52A8\u751F\u6210\u5404\u8BED\u8A00\u4E0E\u6846\u67B6\u7684\u4E1A\u52A1\u4EE3\u7801", action: "\u7ACB\u5373\u751F\u6210", hash: "#/import" }
];
function OverviewPage(props) {
  const rootRef = (0, import_react7.useRef)(null);
  const api = props && props.api || (typeof window !== "undefined" ? window.__postapiApi : void 0);
  const storage = api && api.storage;
  const [projects, setProjects] = (0, import_react7.useState)([]);
  const [project, setProject] = (0, import_react7.useState)(null);
  const [currentId, setCurrentId] = (0, import_react7.useState)("");
  const [isMock, setIsMock] = (0, import_react7.useState)(true);
  const [error, setError] = (0, import_react7.useState)("");
  const [notice, setNotice] = (0, import_react7.useState)("");
  const [newName, setNewName] = (0, import_react7.useState)("");
  const [renameName, setRenameName] = (0, import_react7.useState)("");
  const [pendingDelete, setPendingDelete] = (0, import_react7.useState)("");
  const [formOpen, setFormOpen] = (0, import_react7.useState)(false);
  const [projectFilter, setProjectFilter] = (0, import_react7.useState)("");
  const [cardMenu, setCardMenu] = (0, import_react7.useState)(null);
  const [cardRename, setCardRename] = (0, import_react7.useState)(null);
  (0, import_react7.useEffect)(() => {
    applyTheme(rootRef.current);
  }, []);
  const refresh = async () => {
    if (!storage || typeof storage.listProjects !== "function") {
      setIsMock(true);
      setProjects(MOCK_PROJECTS);
      setProject(MOCK_PROJECT);
      return;
    }
    try {
      const list = await storage.listProjects();
      if (Array.isArray(list)) {
        setProjects(list);
        setIsMock(false);
        if (list.length === 0) {
          setProject(null);
          setCurrentId("");
          setRenameName("");
        }
      }
    } catch (err) {
      setError("\u52A0\u8F7D\u9879\u76EE\u5217\u8868\u5931\u8D25\uFF1A" + errText(err));
    }
  };
  (0, import_react7.useEffect)(() => {
    refresh();
  }, []);
  const openProject = async (projectId) => {
    if (!storage || typeof storage.getProject !== "function") {
      setError("\u5F53\u524D\u6865\u672A\u63D0\u4F9B api.storage.getProject");
      return;
    }
    setError("");
    try {
      const loaded = await storage.getProject(projectId);
      if (loaded) {
        setProject(loaded);
        setCurrentId(loaded.id || projectId);
        setRenameName(loaded.name || "");
        setNotice("\u5DF2\u6253\u5F00\uFF1A" + (loaded.name || loaded.id || projectId));
      } else {
        setError("\u9879\u76EE\u4E0D\u5B58\u5728\uFF1A" + projectId);
      }
    } catch (err) {
      setError("\u6253\u5F00\u9879\u76EE\u5931\u8D25\uFF1A" + errText(err));
    }
  };
  const createProject = async () => {
    if (!storage || typeof storage.createProject !== "function") {
      setError("\u5F53\u524D\u6865\u672A\u63D0\u4F9B api.storage.createProject");
      return;
    }
    const name = String(newName || "").trim();
    if (!name) {
      setError("\u9879\u76EE\u540D\u4E0D\u80FD\u4E3A\u7A7A");
      return;
    }
    setError("");
    try {
      const created = await storage.createProject(name);
      setNewName("");
      setNotice("\u5DF2\u521B\u5EFA\uFF1A" + (created && created.name ? created.name : name));
      await refresh();
      if (created && created.id) await openProject(created.id);
    } catch (err) {
      setError("\u521B\u5EFA\u9879\u76EE\u5931\u8D25\uFF1A" + errText(err));
    }
  };
  const renameProject = async () => {
    if (!storage || typeof storage.renameProject !== "function") {
      setError("\u5F53\u524D\u6865\u672A\u63D0\u4F9B api.storage.renameProject");
      return;
    }
    const name = String(renameName || "").trim();
    if (!name) {
      setError("\u65B0\u9879\u76EE\u540D\u4E0D\u80FD\u4E3A\u7A7A");
      return;
    }
    if (!currentId) {
      setError("\u8BF7\u5148\u6253\u5F00\u4E00\u4E2A\u9879\u76EE\u518D\u91CD\u547D\u540D");
      return;
    }
    setError("");
    try {
      await storage.renameProject(currentId, name);
      setNotice("\u5DF2\u91CD\u547D\u540D\uFF1A" + name);
      await refresh();
    } catch (err) {
      setError("\u91CD\u547D\u540D\u5931\u8D25\uFF1A" + errText(err));
    }
  };
  const deleteProject = async (projectId) => {
    if (pendingDelete !== projectId) {
      setPendingDelete(projectId);
      setNotice("\u518D\u6B21\u70B9\u51FB\u300C\u5220\u9664\u300D\u786E\u8BA4\u5220\u9664\u9879\u76EE " + projectId);
      return;
    }
    if (!projectId) {
      setError("\u9879\u76EE id \u4E3A\u7A7A\uFF0C\u65E0\u6CD5\u5220\u9664");
      return;
    }
    if (!storage || typeof storage.deleteProject !== "function") {
      setError("\u5F53\u524D\u6865\u672A\u63D0\u4F9B api.storage.deleteProject");
      return;
    }
    setError("");
    setPendingDelete("");
    try {
      await storage.deleteProject(projectId);
      setNotice("\u5DF2\u5220\u9664\uFF1A" + projectId);
      if (projectId === currentId) {
        setProject(null);
        setCurrentId("");
        setRenameName("");
      }
      await refresh();
    } catch (err) {
      setError("\u5220\u9664\u9879\u76EE\u5931\u8D25\uFF1A" + errText(err));
    }
  };
  const confirmCardRename = async () => {
    if (!cardRename) return;
    const name = String(cardRename.name || "").trim();
    if (!name) {
      setError("\u65B0\u9879\u76EE\u540D\u4E0D\u80FD\u4E3A\u7A7A");
      return;
    }
    if (!storage || typeof storage.renameProject !== "function") {
      setError("\u5F53\u524D\u6865\u672A\u63D0\u4F9B api.storage.renameProject");
      return;
    }
    setError("");
    try {
      await storage.renameProject(cardRename.id, name);
      setNotice("\u5DF2\u91CD\u547D\u540D\uFF1A" + name);
      setCardRename(null);
      setCardMenu(null);
      if (cardRename.id === currentId) {
        setRenameName(name);
        setProject((prev) => prev && prev.id === cardRename.id ? { ...prev, name } : prev);
      }
      await refresh();
    } catch (err) {
      setError("\u91CD\u547D\u540D\u5931\u8D25\uFF1A" + errText(err));
    }
  };
  const cardMenuItems = (projectId) => {
    const hit = (Array.isArray(projects) ? projects : []).find((p) => p && p.id === projectId);
    return [
      {
        label: "\u91CD\u547D\u540D",
        onClick: () => {
          setCardMenu(null);
          setCardRename({ id: projectId, name: hit && hit.name || "" });
        }
      },
      { divider: true },
      {
        label: "\u5220\u9664",
        danger: true,
        onClick: () => {
          setCardMenu(null);
          deleteProject(projectId);
        }
      }
    ];
  };
  const recent = recentEndpoints(project);
  const cards = projectCards(projects);
  const stats = overviewStats(projects, project);
  const modules = moduleCounts(project);
  const cases = caseCounts(project);
  const hasCurrent = Boolean(currentId);
  const projectKeyword = String(projectFilter || "").trim().toLowerCase();
  const visibleProjects = cards.filter((p) => !projectKeyword || String(p.name || "").toLowerCase().includes(projectKeyword));
  const sidePanel = /* @__PURE__ */ (0, import_react.createElement)("nav", { className: "pp-panel", "aria-label": "\u9879\u76EE\u5217\u8868" }, /* @__PURE__ */ (0, import_react.createElement)("div", { className: "pp-sider-title" }, /* @__PURE__ */ (0, import_react.createElement)("span", { className: "pp-sider-title-name" }, project ? project.name || project.id || "\u9ED8\u8BA4\u9879\u76EE" : "\u9ED8\u8BA4\u9879\u76EE"), /* @__PURE__ */ (0, import_react.createElement)("span", { className: "pp-sider-title-tag" }, projects.length)), /* @__PURE__ */ (0, import_react.createElement)("div", { className: "pp-sider-tree" }, /* @__PURE__ */ (0, import_react.createElement)("div", { className: "pp-sider-head" }, /* @__PURE__ */ (0, import_react.createElement)(
    "input",
    {
      className: "pp-input pp-input-sm",
      type: "search",
      value: projectFilter,
      placeholder: "\u641C\u7D22\u9879\u76EE",
      "aria-label": "\u641C\u7D22\u9879\u76EE",
      onChange: (e) => setProjectFilter(e.target.value)
    }
  ), /* @__PURE__ */ (0, import_react.createElement)(
    "button",
    {
      className: "pp-btn pp-btn-sm pp-btn-primary",
      onClick: () => {
        setFormOpen((v) => !v);
        setNotice("");
      }
    },
    formOpen ? "\u53D6\u6D88" : "+ \u65B0\u5EFA\u9879\u76EE"
  )), visibleProjects.map((p) => /* @__PURE__ */ (0, import_react.createElement)(
    "div",
    {
      key: p.id,
      className: "pp-tree-node",
      "data-active": currentId === p.id ? "true" : "false",
      onClick: () => openProject(p.id)
    },
    /* @__PURE__ */ (0, import_react.createElement)("span", { className: "pp-ellipsis" }, p.name)
  )), visibleProjects.length === 0 ? /* @__PURE__ */ (0, import_react.createElement)(EmptyState, { text: "\u6682\u65E0\u9879\u76EE", hint: "\u70B9\u4E0A\u65B9\u300C+ \u65B0\u5EFA\u9879\u76EE\u300D\u521B\u5EFA\u7B2C\u4E00\u4E2A\u9879\u76EE" }) : null));
  return /* @__PURE__ */ (0, import_react.createElement)("div", { className: "pp-scope pp-page-flush", "data-page": "overview", ref: rootRef }, /* @__PURE__ */ (0, import_react.createElement)("div", { className: "pp-split" }, sidePanel, /* @__PURE__ */ (0, import_react.createElement)("div", { className: "pp-pane", style: { padding: 0, minHeight: 0, overflow: "auto" } }, /* @__PURE__ */ (0, import_react.createElement)("div", { className: "pp-overview-head" }, /* @__PURE__ */ (0, import_react.createElement)("span", { className: "pp-overview-title" }, "\u9879\u76EE\u603B\u89C8"), /* @__PURE__ */ (0, import_react.createElement)("div", { className: "pp-overview-actions" }, /* @__PURE__ */ (0, import_react.createElement)("button", { className: "pp-btn", onClick: refresh }, "\u5237\u65B0"))), /* @__PURE__ */ (0, import_react.createElement)("div", { className: "pp-overview-content" }, /* @__PURE__ */ (0, import_react.createElement)("p", { className: "pp-muted" }, isMock ? "\u793A\u4F8B\u6570\u636E \u2014 api.storage \u672A\u6CE8\u5165\u6216\u4E0D\u53EF\u7528\uFF0C\u4EE5\u4E0B\u4E3A\u6587\u4EF6\u5185 mock" : "\u6570\u636E\u6765\u6E90\uFF1Aapi.storage\uFF08listProjects / getProject\uFF09"), error ? /* @__PURE__ */ (0, import_react.createElement)("p", { className: "pp-error-text" }, error) : null, notice ? /* @__PURE__ */ (0, import_react.createElement)("p", { className: "pp-muted" }, notice) : null, /* @__PURE__ */ (0, import_react.createElement)("section", { className: "pp-card pp-ov-summary" }, /* @__PURE__ */ (0, import_react.createElement)("div", { className: "pp-card-title" }, "\u7EDF\u8BA1"), /* @__PURE__ */ (0, import_react.createElement)("div", { className: "pp-ov-summary-num" }, stats.endpointCount), /* @__PURE__ */ (0, import_react.createElement)("p", { className: "pp-ov-summary-desc" }, "\u63A5\u53E3\u603B\u6570 \xB7 \u9879\u76EE ", stats.projectCount, " \u4E2A \xB7 \u73AF\u5883 ", stats.envCount, " \u4E2A"), /* @__PURE__ */ (0, import_react.createElement)("div", { className: "pp-stats" }, /* @__PURE__ */ (0, import_react.createElement)("div", { className: "pp-stat" }, /* @__PURE__ */ (0, import_react.createElement)("span", { className: "pp-stat-value" }, stats.projectCount), /* @__PURE__ */ (0, import_react.createElement)("span", { className: "pp-stat-label" }, "\u9879\u76EE\u6570")), /* @__PURE__ */ (0, import_react.createElement)("div", { className: "pp-stat" }, /* @__PURE__ */ (0, import_react.createElement)("span", { className: "pp-stat-value" }, stats.endpointCount), /* @__PURE__ */ (0, import_react.createElement)("span", { className: "pp-stat-label" }, "\u63A5\u53E3\u6570")), /* @__PURE__ */ (0, import_react.createElement)("div", { className: "pp-stat" }, /* @__PURE__ */ (0, import_react.createElement)("span", { className: "pp-stat-value" }, stats.envCount), /* @__PURE__ */ (0, import_react.createElement)("span", { className: "pp-stat-label" }, "\u73AF\u5883\u6570")), /* @__PURE__ */ (0, import_react.createElement)("div", { className: "pp-stat" }, /* @__PURE__ */ (0, import_react.createElement)("span", { className: "pp-stat-value" }, fmtTime(stats.latestUpdated)), /* @__PURE__ */ (0, import_react.createElement)("span", { className: "pp-stat-label" }, "\u6700\u8FD1\u66F4\u65B0")))), /* @__PURE__ */ (0, import_react.createElement)("section", { className: "pp-card pp-ov-modules" }, /* @__PURE__ */ (0, import_react.createElement)("div", { className: "pp-ov-counts" }, /* @__PURE__ */ (0, import_react.createElement)("div", { className: "pp-ov-count" }, /* @__PURE__ */ (0, import_react.createElement)("span", { className: "pp-ov-count-num" }, modules.endpointCount), /* @__PURE__ */ (0, import_react.createElement)("span", { className: "pp-ov-count-label" }, "\u63A5\u53E3\u6570")), /* @__PURE__ */ (0, import_react.createElement)("span", { className: "pp-ov-divider" }), /* @__PURE__ */ (0, import_react.createElement)("div", { className: "pp-ov-count" }, /* @__PURE__ */ (0, import_react.createElement)("span", { className: "pp-ov-count-num" }, modules.docsCount), /* @__PURE__ */ (0, import_react.createElement)("span", { className: "pp-ov-count-label" }, "\u6587\u6863\u6570")), /* @__PURE__ */ (0, import_react.createElement)("span", { className: "pp-ov-divider" }), /* @__PURE__ */ (0, import_react.createElement)("div", { className: "pp-ov-count" }, /* @__PURE__ */ (0, import_react.createElement)("span", { className: "pp-ov-count-num" }, modules.schemaCount), /* @__PURE__ */ (0, import_react.createElement)("span", { className: "pp-ov-count-label" }, "\u6570\u636E\u6A21\u578B\u6570")), /* @__PURE__ */ (0, import_react.createElement)("span", { className: "pp-ov-divider" }), /* @__PURE__ */ (0, import_react.createElement)("div", { className: "pp-ov-count" }, /* @__PURE__ */ (0, import_react.createElement)("span", { className: "pp-ov-count-num" }, cases.caseCount), /* @__PURE__ */ (0, import_react.createElement)("span", { className: "pp-ov-count-label" }, "\u5355\u63A5\u53E3\u7528\u4F8B\u6570")), /* @__PURE__ */ (0, import_react.createElement)("span", { className: "pp-ov-divider" }), /* @__PURE__ */ (0, import_react.createElement)("div", { className: "pp-ov-count" }, /* @__PURE__ */ (0, import_react.createElement)("span", { className: "pp-ov-count-num" }, cases.scenarioCount), /* @__PURE__ */ (0, import_react.createElement)("span", { className: "pp-ov-count-label" }, "\u573A\u666F\u7528\u4F8B\u6570"))), /* @__PURE__ */ (0, import_react.createElement)("div", { className: "pp-ov-functions" }, /* @__PURE__ */ (0, import_react.createElement)("div", { className: "pp-ov-left" }, /* @__PURE__ */ (0, import_react.createElement)("div", { className: "pp-ov-current" }, /* @__PURE__ */ (0, import_react.createElement)("label", { className: "pp-form-label" }, "\u5F53\u524D\u9879\u76EE"), /* @__PURE__ */ (0, import_react.createElement)(
    "select",
    {
      className: "pp-select pp-ov-current-value",
      value: currentId,
      onChange: (e) => {
        const v = e.target.value;
        if (v) openProject(v);
      }
    },
    /* @__PURE__ */ (0, import_react.createElement)("option", { value: "" }, projects.length ? "\u8BF7\u9009\u62E9\u9879\u76EE" : "\u6682\u65E0\u9879\u76EE"),
    projects.map((p) => /* @__PURE__ */ (0, import_react.createElement)("option", { key: p.id, value: p.id }, p.name || p.id))
  ), hasCurrent ? null : /* @__PURE__ */ (0, import_react.createElement)("span", { className: "pp-meta" }, "\u5C1A\u672A\u9009\u62E9\u9879\u76EE\uFF1A\u5728\u4E0B\u62C9\u91CC\u9009\u4E00\u4E2A\uFF0C\u6216\u5148\u65B0\u5EFA\u9879\u76EE")), formOpen ? /* @__PURE__ */ (0, import_react.createElement)("div", { className: "pp-ov-form" }, /* @__PURE__ */ (0, import_react.createElement)("div", { className: "pp-card-title" }, "\u65B0\u5EFA / \u91CD\u547D\u540D\u9879\u76EE"), /* @__PURE__ */ (0, import_react.createElement)("div", { className: "pp-form-grid" }, /* @__PURE__ */ (0, import_react.createElement)("label", { className: "pp-form-label" }, "\u65B0\u5EFA\u9879\u76EE"), /* @__PURE__ */ (0, import_react.createElement)("div", { className: "pp-toolbar-inline" }, /* @__PURE__ */ (0, import_react.createElement)(
    "input",
    {
      className: "pp-input",
      placeholder: "\u9879\u76EE\u540D",
      value: newName,
      onChange: (e) => {
        setNewName(e.target.value);
        setNotice("");
      }
    }
  ), /* @__PURE__ */ (0, import_react.createElement)("button", { className: "pp-btn pp-btn-primary", onClick: createProject }, "\u65B0\u5EFA")), /* @__PURE__ */ (0, import_react.createElement)("label", { className: "pp-form-label" }, "\u91CD\u547D\u540D\u5F53\u524D\u9879\u76EE"), /* @__PURE__ */ (0, import_react.createElement)("div", { className: "pp-toolbar-inline" }, /* @__PURE__ */ (0, import_react.createElement)(
    "input",
    {
      className: "pp-input",
      placeholder: "\u65B0\u540D\u79F0",
      value: renameName,
      onChange: (e) => {
        setRenameName(e.target.value);
        setNotice("");
      }
    }
  ), /* @__PURE__ */ (0, import_react.createElement)("button", { className: "pp-btn", disabled: !hasCurrent, onClick: renameProject }, "\u91CD\u547D\u540D")))) : null), /* @__PURE__ */ (0, import_react.createElement)("div", { className: "pp-ov-right" }, ACTIONS.map((a) => /* @__PURE__ */ (0, import_react.createElement)("a", { key: a.key, className: "pp-ov-action", href: a.hash }, a.label))))), /* @__PURE__ */ (0, import_react.createElement)("div", { className: "pp-ov-cards" }, FEATURE_CARDS.map((c) => /* @__PURE__ */ (0, import_react.createElement)("div", { key: c.key, className: "pp-card pp-ov-card" }, /* @__PURE__ */ (0, import_react.createElement)("div", { className: "pp-ov-card-title" }, c.title), /* @__PURE__ */ (0, import_react.createElement)("p", { className: "pp-ov-card-info" }, c.info), /* @__PURE__ */ (0, import_react.createElement)("a", { className: "pp-btn pp-btn-sm", href: c.hash }, c.action)))), /* @__PURE__ */ (0, import_react.createElement)("div", { className: "pp-overview-grid" }, cards.map((p) => /* @__PURE__ */ (0, import_react.createElement)(
    "div",
    {
      key: p.id,
      className: "pp-card pp-card-hover",
      "data-active": currentId === p.id ? "true" : "false",
      onContextMenu: (e) => {
        e.preventDefault();
        setCardRename(null);
        setCardMenu({ id: p.id, x: e.clientX, y: e.clientY });
      }
    },
    /* @__PURE__ */ (0, import_react.createElement)("div", { className: "pp-card-title pp-ellipsis" }, p.name),
    /* @__PURE__ */ (0, import_react.createElement)("div", { className: "pp-meta" }, p.endpointCount === void 0 ? "\u63A5\u53E3\u6570\u672A\u77E5" : p.endpointCount + " \u4E2A\u63A5\u53E3", " \xB7 \u66F4\u65B0\u4E8E ", fmtTime(p.updatedAt)),
    cardRename && cardRename.id === p.id ? /* @__PURE__ */ (0, import_react.createElement)("div", { className: "pp-toolbar-inline", "data-card-rename": "true", style: { marginTop: "var(--sp-2)" } }, /* @__PURE__ */ (0, import_react.createElement)(
      "input",
      {
        className: "pp-input pp-input-sm",
        style: { flex: 1, minWidth: 0 },
        placeholder: "\u65B0\u540D\u79F0",
        value: cardRename.name,
        onChange: (e) => setCardRename((prev) => ({ ...prev, name: e.target.value })),
        onKeyDown: (e) => {
          if (e.key === "Enter") confirmCardRename();
          else if (e.key === "Escape") setCardRename(null);
        },
        "aria-label": "\u65B0\u9879\u76EE\u540D"
      }
    ), /* @__PURE__ */ (0, import_react.createElement)("button", { className: "pp-btn pp-btn-sm pp-btn-primary", onClick: confirmCardRename }, "\u786E\u5B9A"), /* @__PURE__ */ (0, import_react.createElement)("button", { className: "pp-btn pp-btn-sm", onClick: () => setCardRename(null) }, "\u53D6\u6D88")) : null,
    /* @__PURE__ */ (0, import_react.createElement)("div", { className: "pp-toolbar-inline", style: { marginTop: "var(--sp-3)" } }, /* @__PURE__ */ (0, import_react.createElement)("button", { className: "pp-btn", onClick: () => openProject(p.id) }, "\u6253\u5F00"), /* @__PURE__ */ (0, import_react.createElement)("button", { className: "pp-btn pp-btn-danger", onClick: () => deleteProject(p.id) }, pendingDelete === p.id ? "\u786E\u8BA4\u5220\u9664" : "\u5220\u9664"))
  )), cards.length === 0 ? /* @__PURE__ */ (0, import_react.createElement)(EmptyState, { text: "\u6682\u65E0\u9879\u76EE", hint: "\u5148\u5728\u4E0A\u65B9\u65B0\u5EFA\u4E00\u4E2A\u9879\u76EE" }) : null), /* @__PURE__ */ (0, import_react.createElement)("div", { className: "pp-card", style: { marginTop: "var(--sp-5)" } }, /* @__PURE__ */ (0, import_react.createElement)("div", { className: "pp-card-title" }, "\u6700\u8FD1\u63A5\u53E3"), /* @__PURE__ */ (0, import_react.createElement)("div", { className: "pp-table-wrap" }, /* @__PURE__ */ (0, import_react.createElement)("table", { className: "pp-table pp-table-recent" }, /* @__PURE__ */ (0, import_react.createElement)("thead", null, /* @__PURE__ */ (0, import_react.createElement)("tr", null, /* @__PURE__ */ (0, import_react.createElement)("th", { style: { width: "var(--col-md)" } }, "\u65B9\u6CD5"), /* @__PURE__ */ (0, import_react.createElement)("th", null, "\u540D\u79F0"), /* @__PURE__ */ (0, import_react.createElement)("th", null, "URL"), /* @__PURE__ */ (0, import_react.createElement)("th", { style: { width: "var(--col-xl)" } }, "\u66F4\u65B0\u65F6\u95F4"))), /* @__PURE__ */ (0, import_react.createElement)("tbody", null, recent.map((e) => /* @__PURE__ */ (0, import_react.createElement)("tr", { key: e.id, onClick: () => {
    window.location.hash = "#/doc/" + encodeURIComponent(e.id);
  }, "data-clickable": "true" }, /* @__PURE__ */ (0, import_react.createElement)("td", null, /* @__PURE__ */ (0, import_react.createElement)("span", { className: "pp-method", "data-method": e.method }, e.method)), /* @__PURE__ */ (0, import_react.createElement)("td", null, /* @__PURE__ */ (0, import_react.createElement)(
    "span",
    {
      className: "pp-ep-at",
      title: "\u5F15\u7528\u5230\u4F1A\u8BDD\u8F93\u5165\u6846",
      role: "button",
      "aria-label": "\u5F15\u7528\u63A5\u53E3 " + (e.name || e.id) + " \u5230\u4F1A\u8BDD\u8F93\u5165\u6846",
      onClick: endpointAtClickHandler({ projectId: project && project.id, id: e.id, name: e.name, method: e.method, url: e.url })
    },
    "@"
  ), e.name || "-"), /* @__PURE__ */ (0, import_react.createElement)("td", { className: "pp-table-mono pp-muted pp-cell-clip", title: e.url || "" }, e.url || "-"), /* @__PURE__ */ (0, import_react.createElement)("td", { className: "pp-muted" }, fmtTime(e.updatedAt)))), recent.length === 0 ? /* @__PURE__ */ (0, import_react.createElement)("tr", null, /* @__PURE__ */ (0, import_react.createElement)("td", { colSpan: 4, className: "pp-muted pp-table-empty" }, hasCurrent ? "\u5F53\u524D\u9879\u76EE\u6682\u65E0\u63A5\u53E3" : "\u5C1A\u672A\u9009\u62E9\u9879\u76EE")) : null)))), /* @__PURE__ */ (0, import_react.createElement)("div", { className: "pp-toolbar", style: { marginTop: "var(--sp-5)" } }, /* @__PURE__ */ (0, import_react.createElement)("span", { className: "pp-card-title", style: { margin: 0 } }, "\u5FEB\u6377\u5165\u53E3"), /* @__PURE__ */ (0, import_react.createElement)("span", { className: "pp-toolbar-spacer" }), SHORTCUTS.map((s) => /* @__PURE__ */ (0, import_react.createElement)("a", { key: s.hash, className: "pp-btn", href: s.hash }, s.label)))))), cardMenu ? /* @__PURE__ */ (0, import_react.createElement)(
    ContextMenu,
    {
      x: cardMenu.x,
      y: cardMenu.y,
      items: cardMenuItems(cardMenu.id),
      onClose: () => setCardMenu(null)
    }
  ) : null);
}

// src/client/pages/doc.jsx
var import_react11 = require("react");

// src/client/pages/components/ParamTable.jsx
var import_react8 = require("react");
var COLUMN_META = {
  enabled: { title: "", width: "40px", minWidth: 40 },
  key: { title: "\u53C2\u6570\u540D", width: "20%", minWidth: 140, mono: true },
  value: { title: "\u53C2\u6570\u503C", width: "26%", minWidth: 120, mono: true },
  type: { title: "\u7C7B\u578B", width: "var(--col-lg)", minWidth: 120 },
  description: { title: "\u8BF4\u660E", width: "auto", minWidth: 72 }
};
var PARAM_TYPES = ["string", "integer", "number", "boolean", "array", "object"];
var DEFAULT_COLUMNS = ["enabled", "key", "value", "type", "description"];
function blankParamRow() {
  return { key: "", value: "", enabled: true, type: "string", required: false, description: "" };
}
var DEFAULT_MIN_WIDTH = 72;
var OP_WIDTH = 48;
var OP_WIDTH_CSS = OP_WIDTH + "px";
var suggestSeq = 0;
function nextSuggestId() {
  suggestSeq += 1;
  return "pp-param-suggest-" + suggestSeq;
}
function isBlank(v) {
  return v == null || v === "";
}
function collectSuggestions(suggest, query) {
  if (typeof suggest !== "function") return [];
  try {
    const items = suggest(query);
    if (!Array.isArray(items)) return [];
    return items.filter((it) => it && !isBlank(it.key));
  } catch {
    return [];
  }
}
function headStyle(col) {
  const meta = COLUMN_META[col];
  return meta && meta.width ? { width: meta.width } : void 0;
}
function tableMinWidth(columns, editable) {
  let total = editable ? OP_WIDTH : 0;
  for (const col of columns) {
    const meta = COLUMN_META[col];
    total += meta && meta.minWidth ? meta.minWidth : DEFAULT_MIN_WIDTH;
  }
  return total;
}
function requiredMark(row) {
  return row && row.required ? /* @__PURE__ */ (0, import_react.createElement)("span", { key: "req", className: "pp-required-mark" }, "*") : null;
}
function cellInput(meta, value, onChange, listId) {
  return /* @__PURE__ */ (0, import_react.createElement)(
    "input",
    {
      key: "in",
      className: "pp-cell-input pp-input-sm" + (meta.mono ? " pp-input-mono" : ""),
      list: listId,
      value: value == null ? "" : String(value),
      onChange: (e) => onChange(e.target.value)
    }
  );
}
function renderCell(col, row, index, editable, patch, ctx) {
  const meta = COLUMN_META[col] || {};
  const value = row ? row[col] : void 0;
  if (col === "enabled") {
    return /* @__PURE__ */ (0, import_react.createElement)(
      "input",
      {
        type: "checkbox",
        checked: Boolean(value),
        disabled: !editable,
        onChange: editable ? (e) => patch(index, col, e.target.checked) : void 0
      }
    );
  }
  if (col === "key") {
    const mark = requiredMark(row);
    if (!editable) {
      const text = value == null || value === "" ? "-" : String(value);
      return [/* @__PURE__ */ (0, import_react.createElement)("span", { key: "k", className: "pp-table-mono" }, text), mark];
    }
    const onChange = ctx ? (next) => ctx.onKeyChange(index, next) : (next) => patch(index, col, next);
    return [cellInput(meta, value, onChange, ctx ? ctx.suggestId : void 0), mark];
  }
  if (!editable) {
    const blank = value == null || value === "";
    const text = blank ? col === "type" ? "string" : "-" : String(value);
    return /* @__PURE__ */ (0, import_react.createElement)("span", { className: meta.mono ? "pp-table-mono" : void 0 }, text);
  }
  if (col === "type") {
    return /* @__PURE__ */ (0, import_react.createElement)(
      "select",
      {
        className: "pp-cell-input pp-input-sm",
        value: value || "string",
        onChange: (e) => patch(index, col, e.target.value)
      },
      PARAM_TYPES.map((t) => /* @__PURE__ */ (0, import_react.createElement)("option", { key: t, value: t }, t))
    );
  }
  return cellInput(meta, value, (next) => patch(index, col, next));
}
function ParamTable({
  rows,
  onChange,
  readOnly = false,
  columns = DEFAULT_COLUMNS,
  emptyText = "\u65E0",
  emptyHint = "",
  addLabel = "+ \u6DFB\u52A0\u53C2\u6570",
  suggest
}) {
  const list = Array.isArray(rows) ? rows : [];
  const editable = !readOnly && typeof onChange === "function";
  const hasSuggest = editable && typeof suggest === "function";
  const [suggestId] = (0, import_react8.useState)(nextSuggestId);
  const patch = (index, field, value) => {
    const next = list.slice();
    const fields = field && typeof field === "object" ? field : { [field]: value };
    next[index] = { ...next[index], ...fields };
    onChange(next);
  };
  const onKeyChange = (index, value) => {
    const row = list[index] || {};
    const hit = collectSuggestions(suggest, value).find((it) => it.key === value);
    if (!hit) {
      patch(index, "key", value);
      return;
    }
    const fill = { key: value };
    if (isBlank(row.value) && !isBlank(hit.value)) fill.value = hit.value;
    if (isBlank(row.description) && !isBlank(hit.description)) fill.description = hit.description;
    patch(index, fill);
  };
  const cellCtx = hasSuggest ? { suggestId, onKeyChange } : void 0;
  const remove = (index) => {
    const next = list.slice();
    next.splice(index, 1);
    onChange(next);
  };
  if (list.length === 0 && !editable) return /* @__PURE__ */ (0, import_react.createElement)(EmptyState, { text: emptyText, hint: emptyHint });
  if (list.length === 0 && editable) {
    return /* @__PURE__ */ (0, import_react.createElement)(
      "button",
      {
        className: "pp-table-empty-add",
        onClick: () => onChange(list.concat([blankParamRow()]))
      },
      addLabel
    );
  }
  const datalist = hasSuggest ? /* @__PURE__ */ (0, import_react.createElement)("datalist", { id: suggestId }, collectSuggestions(suggest, "").map((it, i) => /* @__PURE__ */ (0, import_react.createElement)("option", { key: it.key + "-" + i, value: it.key, label: it.description || void 0 }))) : null;
  const tableEl = /* @__PURE__ */ (0, import_react.createElement)("table", { className: "pp-table pp-table-params", "data-param-table": true, style: { minWidth: tableMinWidth(columns, editable) } }, /* @__PURE__ */ (0, import_react.createElement)("thead", null, /* @__PURE__ */ (0, import_react.createElement)("tr", null, columns.map((col) => /* @__PURE__ */ (0, import_react.createElement)("th", { key: col, "data-col": col, style: headStyle(col) }, COLUMN_META[col] ? COLUMN_META[col].title : col)), editable ? /* @__PURE__ */ (0, import_react.createElement)("th", { "data-col": "op", style: { width: OP_WIDTH_CSS } }, "\u64CD\u4F5C") : null)), /* @__PURE__ */ (0, import_react.createElement)("tbody", null, list.map((row, index) => /* @__PURE__ */ (0, import_react.createElement)("tr", { key: index }, columns.map((col) => /* @__PURE__ */ (0, import_react.createElement)("td", { key: col, "data-col": col }, renderCell(col, row, index, editable, patch, cellCtx))), editable ? /* @__PURE__ */ (0, import_react.createElement)("td", { "data-col": "op" }, /* @__PURE__ */ (0, import_react.createElement)("button", { className: "pp-json-viewer-btn", title: "\u5220\u9664\u8BE5\u884C", onClick: () => remove(index) }, "\xD7")) : null)), editable ? /* @__PURE__ */ (0, import_react.createElement)("tr", null, /* @__PURE__ */ (0, import_react.createElement)("td", { colSpan: columns.length + 1 }, /* @__PURE__ */ (0, import_react.createElement)("button", { className: "pp-btn pp-btn-sm pp-btn-ghost pp-table-add", onClick: () => onChange(list.concat([blankParamRow()])) }, addLabel))) : null));
  return hasSuggest ? /* @__PURE__ */ (0, import_react.createElement)(import_react.Fragment, null, datalist, tableEl) : tableEl;
}

// src/client/pages/components/FolderTree.jsx
var import_react9 = require("react");
var INDENT_STEP = "var(--sp-4)";
function indentStyle(depth) {
  const step = Math.max(0, (Number(depth) || 1) - 1);
  if (!step) return void 0;
  return { paddingLeft: "calc(" + INDENT_STEP + " * " + step + ")" };
}
function byOrder(a, b) {
  return (Number(a && a.order) || 0) - (Number(b && b.order) || 0);
}
function orderOf(item) {
  return Number(item && item.order) || 0;
}
function isBlankParent(v) {
  return v == null || v === "";
}
function isDescendantFolder(targetId, rootId, folders) {
  let cur = folders.find((f) => f.id === targetId);
  const guard = /* @__PURE__ */ new Set();
  while (cur) {
    if (guard.has(cur.id)) return false;
    guard.add(cur.id);
    if (cur.parentId === rootId) return true;
    cur = cur.parentId == null ? null : folders.find((f) => f.id === cur.parentId);
  }
  return false;
}
function layerSiblings(kind, parentId, folders, endpoints, folderIds) {
  if (kind === "folder") {
    return folders.filter((f) => parentId == null ? isBlankParent(f.parentId) : f.parentId === parentId);
  }
  return endpoints.filter((e) => {
    if (parentId == null) return isBlankParent(e.folderId) || !folderIds.has(e.folderId);
    return e.folderId === parentId;
  });
}
function computeTreeMove(project, move) {
  const m = move && typeof move === "object" ? move : {};
  const folders = (Array.isArray(project && project.folders) ? project.folders : []).filter(Boolean);
  const endpoints = (Array.isArray(project && project.endpoints) ? project.endpoints : []).filter(Boolean);
  const folderIds = new Set(folders.map((f) => f.id));
  const kind = m.kind === "folder" || m.kind === "endpoint" ? m.kind : "";
  const id = m.id == null ? "" : String(m.id);
  const position = m.position === "before" ? "before" : "into";
  const targetId = m.targetId == null ? "" : String(m.targetId);
  if (!kind || id === "") return [];
  const node = kind === "folder" ? folders.find((f) => f.id === id) : endpoints.find((e) => e.id === id);
  if (!node) return [];
  let parentId = null;
  let siblings = [];
  if (m.targetKind === "root") {
    if (position === "before") return [];
    parentId = null;
    siblings = layerSiblings(kind, null, folders, endpoints, folderIds);
  } else if (m.targetKind === "folder") {
    const target = folders.find((f) => f.id === targetId);
    if (!target) return [];
    if (kind === "folder") {
      if (target.id === node.id) return [];
      if (isDescendantFolder(target.id, node.id, folders)) return [];
      parentId = position === "before" ? isBlankParent(target.parentId) ? null : target.parentId : target.id;
    } else {
      parentId = target.id;
    }
    siblings = layerSiblings(kind, parentId, folders, endpoints, folderIds);
  } else if (m.targetKind === "endpoint") {
    const target = endpoints.find((e) => e.id === targetId);
    if (!target) return [];
    if (position !== "before") return [];
    if (kind !== "endpoint") return [];
    if (target.id === node.id) return [];
    parentId = isBlankParent(target.folderId) || !folderIds.has(target.folderId) ? null : target.folderId;
    siblings = layerSiblings("endpoint", parentId, folders, endpoints, folderIds);
  } else {
    return [];
  }
  const rest = siblings.slice().sort(byOrder).filter((x) => x.id !== node.id);
  let insertIndex = rest.length;
  if (position === "before") {
    const ti = rest.findIndex((x) => x.id === targetId);
    insertIndex = ti < 0 ? rest.length : ti;
  }
  const arrangement = rest.slice();
  arrangement.splice(insertIndex, 0, node);
  const oldParentId = kind === "folder" ? isBlankParent(node.parentId) ? null : node.parentId : isBlankParent(node.folderId) || !folderIds.has(node.folderId) ? null : node.folderId;
  const sameLayer = oldParentId === parentId;
  const opOf = (item, index, moved) => {
    const itemParentId = kind === "folder" ? isBlankParent(item.parentId) ? null : item.parentId : isBlankParent(item.folderId) || !folderIds.has(item.folderId) ? null : item.folderId;
    return {
      kind,
      id: item.id,
      parentId: moved ? parentId : itemParentId,
      order: index
    };
  };
  const ops = [];
  arrangement.forEach((item, index) => {
    const moved = item.id === node.id;
    if (moved || orderOf(item) !== index) ops.push(opOf(item, index, moved));
  });
  if (!sameLayer) {
    const sourceRest = layerSiblings(kind, oldParentId, folders, endpoints, folderIds).slice().sort(byOrder).filter((x) => x.id !== node.id);
    sourceRest.forEach((item, index) => {
      if (orderOf(item) !== index) ops.push(opOf(item, index, false));
    });
  }
  return ops;
}
function FolderTree({ project, activeEndpointId, onPick, onToggle, collapsed, readOnly = false, onMove, onContextMenu }) {
  const folders = (Array.isArray(project && project.folders) ? project.folders : []).filter(Boolean);
  const endpoints = (Array.isArray(project && project.endpoints) ? project.endpoints : []).filter(Boolean);
  const collapsedMap = collapsed && typeof collapsed === "object" ? collapsed : {};
  const folderIds = new Set(folders.map((f) => f.id));
  const dragRef = (0, import_react9.useRef)(null);
  const [dropHint, setDropHint] = (0, import_react9.useState)(null);
  const pick = (endpointId) => {
    if (readOnly || typeof onPick !== "function") return;
    onPick(endpointId);
  };
  const toggle = (folderId) => {
    if (typeof onToggle !== "function") return;
    onToggle(folderId);
  };
  const contextMenuAt = (kind, id) => (e) => {
    if (typeof onContextMenu !== "function" || !e) return;
    e.preventDefault();
    if (typeof e.stopPropagation === "function") e.stopPropagation();
    onContextMenu(kind, id, e.clientX, e.clientY);
  };
  const dragStart = (kind, id) => (e) => {
    dragRef.current = { kind, id };
    const dt = e && e.dataTransfer;
    if (dt && typeof dt.setData === "function") {
      try {
        dt.setData("application/x-postapi-node", JSON.stringify({ kind, id }));
      } catch {
      }
      if (typeof dt.setDragImage !== "function") {
      }
    }
  };
  const dragEnd = () => {
    dragRef.current = null;
    setDropHint(null);
  };
  const dragOver = (kind, id) => (e) => {
    if (e && e.preventDefault) e.preventDefault();
    const dt = e && e.dataTransfer;
    if (dt) dt.dropEffect = "move";
    setDropHint((prev) => prev && prev.kind === kind && prev.id === id ? prev : { kind, id });
  };
  const dragLeave = (kind, id) => () => {
    setDropHint((prev) => prev && prev.kind === kind && prev.id === id ? null : prev);
  };
  const drop = (targetKind, targetId) => (e) => {
    if (e && e.preventDefault) e.preventDefault();
    const from = dragRef.current || parseDragPayload(e);
    dragRef.current = null;
    setDropHint(null);
    if (!from) return;
    const position = targetKind === "endpoint" ? "before" : "into";
    let mv = { kind: from.kind, id: from.id, targetKind, targetId, position };
    if (from.kind === "folder" && targetKind === "endpoint") {
      const ep = endpoints.find((x) => x.id === targetId);
      if (!ep) return;
      mv = isBlankParent(ep.folderId) || !folderIds.has(ep.folderId) ? { kind: from.kind, id: from.id, targetKind: "root", position: "into" } : { kind: from.kind, id: from.id, targetKind: "folder", targetId: ep.folderId, position: "into" };
    }
    const ops = computeTreeMove(project, mv);
    if (typeof onMove !== "function") return;
    for (const op of ops) onMove(op);
  };
  const parseDragPayload = (e) => {
    const dt = e && e.dataTransfer;
    if (!dt || typeof dt.getData !== "function") return null;
    try {
      const raw = dt.getData("application/x-postapi-node");
      const parsed = raw ? JSON.parse(raw) : null;
      return parsed && parsed.id ? parsed : null;
    } catch {
      return null;
    }
  };
  const rowDropProps = (kind, id) => readOnly ? {} : {
    draggable: true,
    onDragStart: dragStart(kind, id),
    onDragEnd: dragEnd,
    onDragOver: dragOver(kind, id),
    onDragLeave: dragLeave(kind, id),
    onDrop: drop(kind, id),
    "data-drop": dropHint && dropHint.kind === kind && dropHint.id === id ? "true" : void 0
  };
  const renderEndpoint = (ep, depth) => /* @__PURE__ */ (0, import_react.createElement)(
    "div",
    {
      key: ep.id,
      className: "pp-tree-row pp-tree-node",
      "data-depth": depth,
      "data-active": Boolean(activeEndpointId) && ep.id === activeEndpointId,
      onClick: () => pick(ep.id),
      style: indentStyle(depth),
      onContextMenu: contextMenuAt("endpoint", ep.id),
      ...rowDropProps("endpoint", ep.id)
    },
    /* @__PURE__ */ (0, import_react.createElement)(
      "span",
      {
        className: "pp-ep-at",
        title: "\u5F15\u7528\u5230\u4F1A\u8BDD\u8F93\u5165\u6846",
        role: "button",
        "aria-label": "\u5F15\u7528\u63A5\u53E3 " + (ep.name || ep.id) + " \u5230\u4F1A\u8BDD\u8F93\u5165\u6846",
        onClick: endpointAtClickHandler({ projectId: project && project.id, id: ep.id, name: ep.name, method: ep.method, url: ep.url })
      },
      "@"
    ),
    /* @__PURE__ */ (0, import_react.createElement)("span", { className: "pp-method", "data-method": ep.method }, ep.method),
    /* @__PURE__ */ (0, import_react.createElement)("span", { className: "pp-ellipsis" }, ep.name || "\u672A\u547D\u540D\u63A5\u53E3")
  );
  const renderFolder = (folder, depth) => {
    const children = folders.filter((f) => f.parentId === folder.id).sort(byOrder);
    const own = endpoints.filter((e) => e.folderId === folder.id).sort(byOrder);
    const isCollapsed = Boolean(collapsedMap[folder.id]);
    return /* @__PURE__ */ (0, import_react.createElement)("div", { key: folder.id }, /* @__PURE__ */ (0, import_react.createElement)(
      "div",
      {
        className: "pp-tree-row pp-tree-node",
        "data-depth": depth,
        onClick: () => toggle(folder.id),
        style: indentStyle(depth),
        onContextMenu: contextMenuAt("folder", folder.id),
        ...rowDropProps("folder", folder.id)
      },
      /* @__PURE__ */ (0, import_react.createElement)("span", { className: "pp-tree-caret" }, isCollapsed ? "\u25B8" : "\u25BE"),
      /* @__PURE__ */ (0, import_react.createElement)("span", { className: "pp-ellipsis" }, (folder.name || "\u672A\u547D\u540D\u76EE\u5F55") + "(" + own.length + ")")
    ), isCollapsed ? null : /* @__PURE__ */ (0, import_react.createElement)(import_react.Fragment, null, children.map((child) => renderFolder(child, depth + 1)), own.map((ep) => renderEndpoint(ep, depth + 1))));
  };
  const topFolders = folders.filter((f) => f.parentId == null || f.parentId === "").sort(byOrder);
  const loose = endpoints.filter((e) => e.folderId == null || e.folderId === "" || !folderIds.has(e.folderId)).sort(byOrder);
  const isEmpty = folders.length === 0 && endpoints.length === 0;
  return /* @__PURE__ */ (0, import_react.createElement)("div", { className: "pp-tree", onContextMenu: contextMenuAt("root", "") }, /* @__PURE__ */ (0, import_react.createElement)("div", { className: "pp-tree-group", "data-depth": "1", onContextMenu: contextMenuAt("root", "") }, project && project.name || "\u9ED8\u8BA4\u6A21\u5757"), topFolders.map((folder) => renderFolder(folder, 2)), loose.length > 0 ? /* @__PURE__ */ (0, import_react.createElement)("div", null, /* @__PURE__ */ (0, import_react.createElement)("div", { className: "pp-tree-group", "data-depth": "2" }, "\u672A\u5F52\u7C7B"), loose.map((ep) => renderEndpoint(ep, 3))) : null, isEmpty ? /* @__PURE__ */ (0, import_react.createElement)(EmptyState, { icon: null, text: "\u6682\u65E0\u76EE\u5F55\u4E0E\u63A5\u53E3" }) : null);
}

// src/client/pages/components/JsonEditor.jsx
var import_react10 = require("react");
function JsonEditor({ value = "", onChange, readOnly = false, rows = 8, placeholder = "{}" }) {
  const [error, setError] = (0, import_react10.useState)("");
  const text = value == null ? "" : String(value);
  const transform = (fn, label) => {
    try {
      const next = fn(JSON.parse(text));
      setError("");
      if (typeof onChange === "function") onChange(next);
    } catch (err) {
      setError(label + "\u5931\u8D25\uFF1A" + (err && err.message ? err.message : String(err)));
    }
  };
  return /* @__PURE__ */ (0, import_react.createElement)("div", null, readOnly ? null : /* @__PURE__ */ (0, import_react.createElement)("div", { className: "pp-toolbar-inline", style: { marginBottom: "var(--sp-2)" } }, /* @__PURE__ */ (0, import_react.createElement)("button", { className: "pp-btn pp-btn-sm", onClick: () => transform((v) => JSON.stringify(v, null, 2), "\u683C\u5F0F\u5316") }, "\u683C\u5F0F\u5316"), /* @__PURE__ */ (0, import_react.createElement)("button", { className: "pp-btn pp-btn-sm", onClick: () => transform((v) => JSON.stringify(v), "\u538B\u7F29") }, "\u538B\u7F29")), /* @__PURE__ */ (0, import_react.createElement)(
    "textarea",
    {
      className: "pp-json-editor",
      rows,
      readOnly,
      placeholder,
      value: text,
      onChange: (e) => {
        if (typeof onChange === "function") onChange(e.target.value);
      }
    }
  ), error ? /* @__PURE__ */ (0, import_react.createElement)("p", { className: "pp-error-text" }, error) : null);
}

// src/client/pages/components/StatusPill.jsx
function statusToneClass(status) {
  const code = Number(status);
  if (!Number.isFinite(code) || code <= 0) return "pp-pill-bad";
  if (code < 300) return "pp-pill-ok";
  if (code < 400) return "pp-pill-warn";
  return "pp-pill-bad";
}
var TONE_ALIAS = { ok: "pp-pill-ok", warn: "pp-pill-warn", bad: "pp-pill-bad", accent: "pp-pill-accent" };
function StatusPill({ status, text = "", tone }) {
  const cls = tone ? TONE_ALIAS[tone] || (String(tone).indexOf("pp-pill") === 0 ? String(tone) : statusToneClass(status)) : statusToneClass(status);
  return /* @__PURE__ */ (0, import_react.createElement)("span", { className: "pp-pill " + cls }, status == null || status === "" ? "-" : String(status), text ? " " + text : "");
}

// src/client/pages/doc.jsx
(window.__postapiQueue = window.__postapiQueue || []).push(["doc", DocPage]);
var FENCE = "```";
var MOCK_PROJECT2 = {
  id: "proj_demo01",
  name: "\u8BA2\u5355\u4E2D\u5FC3\uFF08\u793A\u4F8B\u6570\u636E\uFF09",
  description: "\u6F14\u793A\u9879\u76EE\uFF1A\u5305\u542B\u8BA2\u5355\u4E0E\u652F\u4ED8\u4E24\u6761\u4E1A\u52A1\u7EBF\u3002",
  folders: [
    { id: "fld_01", name: "\u8BA2\u5355\u7BA1\u7406", parentId: null, order: 0 },
    { id: "fld_02", name: "\u652F\u4ED8", parentId: null, order: 1 }
  ],
  environments: [
    { id: "env_01", name: "\u5F00\u53D1\u73AF\u5883", baseUrl: "https://api.example.test", isDefault: true, variables: [] }
  ],
  testCases: [],
  endpoints: [
    {
      id: "ep_1001",
      name: "\u67E5\u8BE2\u8BA2\u5355\u5217\u8868",
      folderId: "fld_01",
      order: 0,
      protocol: "http",
      method: "GET",
      url: "/api/v1/orders",
      description: "\u5206\u9875\u67E5\u8BE2\u5F53\u524D\u7528\u6237\u7684\u8BA2\u5355\uFF0C\u652F\u6301\u6309\u72B6\u6001\u8FC7\u6EE4\u3002\n\n### \u8BF4\u660E\n- \u9700\u8981 Bearer \u8BA4\u8BC1\n- \u5355\u9875\u6700\u591A 100 \u6761",
      params: [
        { key: "page", value: "1", enabled: true, description: "\u9875\u7801", required: false, type: "number" },
        { key: "pageSize", value: "20", enabled: true, description: "\u6BCF\u9875\u6761\u6570", required: false, type: "number" },
        { key: "status", value: "PAID", enabled: false, description: "\u8BA2\u5355\u72B6\u6001", required: false, type: "string" }
      ],
      pathParams: [],
      headers: [
        { key: "Accept", value: "application/json", enabled: true, description: "", required: false, type: "string" }
      ],
      cookies: [],
      body: { type: "none", content: "", schema: null, examples: [] },
      auth: { type: "bearer", token: "{{token}}", username: "", password: "", key: "", value: "", addTo: "header" },
      responses: [
        {
          id: "res_1001a",
          name: "\u6210\u529F",
          code: 200,
          contentType: "application/json",
          body: '{\n  "code": 0,\n  "data": {\n    "total": 42,\n    "items": [\n      { "orderId": "ORD-001", "status": "PAID", "amount": 9900 }\n    ]\n  }\n}',
          schema: null,
          headers: [{ key: "content-type", value: "application/json" }],
          enabled: true,
          isDefault: true
        },
        {
          id: "res_1001b",
          name: "\u672A\u8BA4\u8BC1",
          code: 401,
          contentType: "application/json",
          body: '{\n  "code": 401,\n  "message": "unauthorized"\n}',
          schema: null,
          headers: [],
          enabled: true,
          isDefault: false
        }
      ],
      mock: { enabled: true, delayMs: 120, rules: [] },
      tags: ["\u8BA2\u5355"],
      status: "developing"
    },
    {
      id: "ep_1002",
      name: "\u521B\u5EFA\u8BA2\u5355",
      folderId: "fld_01",
      order: 1,
      protocol: "http",
      method: "POST",
      url: "/api/v1/orders",
      description: "\u6839\u636E\u5546\u54C1\u6761\u76EE\u521B\u5EFA\u8BA2\u5355\u3002",
      params: [],
      pathParams: [],
      headers: [
        { key: "Content-Type", value: "application/json", enabled: true, description: "", required: true, type: "string" }
      ],
      cookies: [],
      body: { type: "json", content: '{\n  "skuId": "SKU-1001",\n  "quantity": 2\n}', schema: null, examples: [] },
      auth: { type: "bearer", token: "{{token}}", username: "", password: "", key: "", value: "", addTo: "header" },
      responses: [
        {
          id: "res_1002a",
          name: "\u521B\u5EFA\u6210\u529F",
          code: 201,
          contentType: "application/json",
          body: '{\n  "code": 0,\n  "data": { "orderId": "ORD-002", "status": "CREATED" }\n}',
          schema: null,
          headers: [],
          enabled: true,
          isDefault: true
        }
      ],
      mock: { enabled: false, delayMs: 0, rules: [] },
      tags: ["\u8BA2\u5355"],
      status: "developing"
    },
    {
      id: "ep_1003",
      name: "\u53D6\u6D88\u8BA2\u5355",
      folderId: "fld_01",
      order: 2,
      protocol: "http",
      method: "DELETE",
      url: "/api/v1/orders/{orderId}",
      description: "\u53D6\u6D88\u672A\u652F\u4ED8\u7684\u8BA2\u5355\u3002",
      params: [],
      pathParams: [
        { key: "orderId", value: "ORD-001", enabled: true, description: "\u8BA2\u5355\u53F7", required: true, type: "string" }
      ],
      headers: [],
      cookies: [],
      body: { type: "none", content: "", schema: null, examples: [] },
      auth: { type: "none", token: "", username: "", password: "", key: "", value: "", addTo: "header" },
      responses: [
        { id: "res_1003a", name: "\u5DF2\u53D6\u6D88", code: 204, contentType: "application/json", body: "", schema: null, headers: [], enabled: true, isDefault: true }
      ],
      mock: { enabled: false, delayMs: 0, rules: [] },
      tags: ["\u8BA2\u5355"],
      status: "developing"
    }
  ]
};
var ANCHORS = [
  { id: "sec-info", label: "\u57FA\u672C\u4FE1\u606F" },
  { id: "sec-path", label: "Path \u53C2\u6570" },
  { id: "sec-params", label: "Query \u53C2\u6570" },
  { id: "sec-headers", label: "\u8BF7\u6C42\u5934" },
  { id: "sec-cookies", label: "Cookies" },
  { id: "sec-body", label: "\u8BF7\u6C42\u4F53" },
  { id: "sec-auth", label: "\u8BA4\u8BC1" },
  { id: "sec-response", label: "\u54CD\u5E94\u793A\u4F8B" },
  { id: "sec-status", label: "\u72B6\u6001\u7801" },
  { id: "sec-code", label: "\u4EE3\u7801\u751F\u6210" }
];
var VIEWS = [
  { id: "doc", label: "\u6587\u6863" },
  { id: "run", label: "\u8FD0\u884C" },
  { id: "case", label: "\u7528\u4F8B" },
  { id: "mock", label: "Mock" },
  { id: "settings", label: "\u8BBE\u7F6E" }
];
var METHODS = ["GET", "POST", "PUT", "DELETE", "PATCH", "HEAD", "OPTIONS"];
var BODY_TYPES = ["none", "json", "form", "urlencoded", "raw", "binary", "xml", "graphql"];
var STATUS_OPTIONS = ["developing", "testing", "done", "deprecated"];
var TREE_METHODS = ["GET", "POST", "PUT", "DELETE", "PATCH", "HEAD", "OPTIONS"];
var AUTH_LABEL = {
  none: "\u65E0\u8BA4\u8BC1",
  bearer: "Bearer Token\uFF08Authorization: Bearer <token>\uFF09",
  basic: "Basic\uFF08\u7528\u6237\u540D / \u5BC6\u7801\uFF09",
  apikey: "API Key\uFF08\u5199\u5165 header \u6216 query\uFF09",
  oauth2: "OAuth 2.0\uFF08\u89C4\u5212\u4E2D\uFF1A\u4EC5\u4FDD\u7559\u7C7B\u578B\u4F4D\uFF09",
  digest: "Digest\uFF08\u89C4\u5212\u4E2D\uFF1A\u4EC5\u4FDD\u7559\u7C7B\u578B\u4F4D\uFF09"
};
var STATUS_LABEL = { developing: "\u5F00\u53D1\u4E2D", testing: "\u6D4B\u8BD5\u4E2D", done: "\u5DF2\u5B8C\u6210", deprecated: "\u5DF2\u5E9F\u5F03" };
var STATUS_TONE = { developing: "pp-pill-accent", testing: "pp-pill-warn", done: "pp-pill-ok", deprecated: "pp-pill-bad" };
function resolveApi() {
  return typeof window !== "undefined" ? window.__postapiApi : null;
}
function errText2(err) {
  return err && err.message ? err.message : String(err);
}
function applyMoveOp(prev, op) {
  if (!op || !prev || typeof prev !== "object" || !op.id) return prev;
  const parentId = op.parentId == null ? null : op.parentId;
  const order = Number.isFinite(op.order) ? op.order : 0;
  if (op.kind === "folder") {
    return { ...prev, folders: (prev.folders || []).map((f) => f.id === op.id ? { ...f, parentId, order } : f) };
  }
  if (op.kind === "endpoint") {
    return { ...prev, endpoints: (prev.endpoints || []).map((e) => e.id === op.id ? { ...e, folderId: parentId, order } : e) };
  }
  return prev;
}
function readEndpointIdFromHash() {
  if (typeof window === "undefined") return "";
  const m = /^#\/doc\/([^/?#]+)/.exec(window.location.hash || "");
  return m ? decodeURIComponent(m[1]) : "";
}
var DEBUG_TARGET_KEY = "postapi.debug.target";
var DRAFT_KEY = "postapi.debug.draft";
function draftOf(ep) {
  if (!ep) return null;
  const rows = (v) => Array.isArray(v) ? v.map((r) => ({ ...r })) : [];
  return {
    id: ep.id || "",
    name: ep.name || "",
    folderId: ep.folderId || null,
    method: ep.method || "GET",
    url: ep.url || "",
    params: rows(ep.params),
    pathParams: rows(ep.pathParams),
    headers: rows(ep.headers),
    cookies: rows(ep.cookies),
    body: { type: ep.body && ep.body.type || "none", content: ep.body && ep.body.content || "" },
    auth: {
      type: ep.auth && ep.auth.type || "none",
      token: ep.auth && ep.auth.token || "",
      username: ep.auth && ep.auth.username || "",
      password: ep.auth && ep.auth.password || "",
      key: ep.auth && ep.auth.key || "",
      value: ep.auth && ep.auth.value || "",
      addTo: ep.auth && ep.auth.addTo || "header"
    },
    responses: rows(ep.responses),
    preScript: ep.preScript || "",
    postScript: ep.postScript || "",
    assertions: Array.isArray(ep.assertions) ? ep.assertions.map((a) => ({ ...a })) : [],
    extractors: Array.isArray(ep.extractors) ? ep.extractors.map((x) => ({ ...x })) : [],
    waitMs: Number.isFinite(ep.waitMs) ? ep.waitMs : 0
  };
}
function gotoDebug(projectId, endpointId) {
  try {
    if (typeof localStorage !== "undefined") {
      localStorage.setItem(DEBUG_TARGET_KEY, JSON.stringify({ projectId: projectId || "", endpointId: endpointId || "" }));
    }
  } catch {
  }
  if (typeof window !== "undefined") window.location.hash = "#/debug";
}
function blankEndpoint(folderId) {
  return {
    id: "",
    name: "",
    folderId: folderId || null,
    order: 0,
    protocol: "http",
    method: "GET",
    url: "",
    params: [],
    pathParams: [],
    headers: [],
    cookies: [],
    body: { type: "none", content: "", schema: null, examples: [] },
    auth: { type: "none", token: "", username: "", password: "", key: "", value: "", addTo: "header" },
    responses: [],
    mock: { enabled: false, delayMs: 0, rules: [] },
    description: "",
    tags: [],
    status: "developing"
  };
}
function upsertEndpoint(list, saved) {
  const arr = Array.isArray(list) ? list.slice() : [];
  if (!saved || !saved.id) return arr;
  const at = arr.findIndex((e) => e && e.id === saved.id);
  if (at >= 0) arr[at] = { ...arr[at], ...saved };
  else arr.push(saved);
  return arr;
}
function renderInline(text, keyPrefix) {
  const nodes = [];
  const re = /(\x60[^\x60]+\x60)|(\*\*[^*]+\*\*)|(\[[^\]]+\]\([^)]+\))/g;
  let last = 0;
  let m;
  let i = 0;
  while (m = re.exec(text)) {
    if (m.index > last) nodes.push(text.slice(last, m.index));
    const token = m[0];
    const key = keyPrefix + "-" + i++;
    if (token.charAt(0) === "`") nodes.push(/* @__PURE__ */ (0, import_react.createElement)("code", { key, className: "pp-mono" }, token.slice(1, -1)));
    else if (token.slice(0, 2) === "**") nodes.push(/* @__PURE__ */ (0, import_react.createElement)("strong", { key }, token.slice(2, -2)));
    else {
      const link = /^\[([^\]]+)\]\(([^)]+)\)$/.exec(token);
      nodes.push(/* @__PURE__ */ (0, import_react.createElement)("a", { key, href: link[2] }, link[1]));
    }
    last = m.index + token.length;
  }
  if (last < text.length) nodes.push(text.slice(last));
  return nodes;
}
function Markdown({ text }) {
  const src = text == null ? "" : String(text);
  if (src.trim() === "") return /* @__PURE__ */ (0, import_react.createElement)("p", { className: "pp-meta" }, "\uFF08\u65E0\u63CF\u8FF0\uFF09");
  const blocks = [];
  let buffer = [];
  let inFence = false;
  let listItems = [];
  const flushFence = (key) => {
    blocks.push(/* @__PURE__ */ (0, import_react.createElement)("pre", { key, className: "pp-pre pp-pre-scroll" }, buffer.join("\n")));
    buffer = [];
  };
  const flushList = (key) => {
    if (listItems.length === 0) return;
    blocks.push(
      /* @__PURE__ */ (0, import_react.createElement)("ul", { key, className: "pp-md-list" }, listItems.map((item, idx) => /* @__PURE__ */ (0, import_react.createElement)("li", { key: idx }, renderInline(item, key + "-li" + idx))))
    );
    listItems = [];
  };
  src.split("\n").forEach((line, index) => {
    const key = "md-" + index;
    if (line.trim().startsWith(FENCE)) {
      if (inFence) {
        flushFence(key);
        inFence = false;
      } else {
        flushList(key + "-l");
        inFence = true;
      }
      return;
    }
    if (inFence) {
      buffer.push(line);
      return;
    }
    const heading = /^(#{1,6})\s+(.*)$/.exec(line);
    if (heading) {
      flushList(key + "-l");
      blocks.push(/* @__PURE__ */ (0, import_react.createElement)("div", { key, className: "pp-doc-h2" }, renderInline(heading[2], key)));
      return;
    }
    if (/^\s*[-*]\s+/.test(line)) {
      listItems.push(line.replace(/^\s*[-*]\s+/, ""));
      return;
    }
    flushList(key + "-l");
    if (line.trim() === "") return;
    blocks.push(/* @__PURE__ */ (0, import_react.createElement)("p", { key, style: { margin: "0 0 var(--sp-2) 0" } }, renderInline(line, key)));
  });
  flushList("md-end-list");
  if (inFence) flushFence("md-end-fence");
  return /* @__PURE__ */ (0, import_react.createElement)("div", null, blocks);
}
function joinUrl(baseUrl, url) {
  const raw = String(url || "");
  if (/^https?:\/\//i.test(raw)) return raw;
  const base = String(baseUrl || "").replace(/\/+$/, "");
  if (!base) return raw;
  return base + (raw.charAt(0) === "/" ? raw : "/" + raw);
}
function buildCurl(ep, baseUrl) {
  if (!ep) return "";
  const enabled = (rows) => (Array.isArray(rows) ? rows : []).filter((r) => r && r.enabled !== false && r.key);
  let url = joinUrl(baseUrl, ep.url);
  for (const p of enabled(ep.pathParams)) url = url.replace("{" + p.key + "}", String(p.value == null ? "" : p.value));
  const query = enabled(ep.params).map((p) => encodeURIComponent(p.key) + "=" + encodeURIComponent(p.value == null ? "" : p.value)).join("&");
  if (query) url += (url.indexOf("?") >= 0 ? "&" : "?") + query;
  const lines = ["curl -X " + (ep.method || "GET") + " '" + url + "'"];
  for (const h of enabled(ep.headers)) lines.push("  -H '" + h.key + ": " + (h.value == null ? "" : h.value) + "'");
  const auth = ep.auth || {};
  if (auth.type === "bearer" && auth.token) lines.push("  -H 'Authorization: Bearer " + auth.token + "'");
  if (auth.type === "basic") lines.push("  -u '" + (auth.username || "") + ":" + (auth.password || "") + "'");
  if (auth.type === "apikey" && auth.key) {
    if (auth.addTo === "query") lines.push("  # query: " + auth.key + "=" + (auth.value || ""));
    else lines.push("  -H '" + auth.key + ": " + (auth.value || "") + "'");
  }
  const body = ep.body || {};
  if (body.type && body.type !== "none" && body.content) {
    lines.push("  --data-raw '" + String(body.content).replace(/'/g, "'\\''") + "'");
  }
  return lines.join(" \\\n");
}
function DocPage({ route, api }) {
  const rootRef = (0, import_react11.useRef)(null);
  (0, import_react11.useEffect)(() => applyTheme(rootRef.current), []);
  const apiRef = resolveApi() || api;
  const [projects, setProjects] = (0, import_react11.useState)([]);
  const [projectId, setProjectId] = (0, import_react11.useState)("");
  const [project, setProject] = (0, import_react11.useState)(null);
  const [isMock, setIsMock] = (0, import_react11.useState)(false);
  const [error, setError] = (0, import_react11.useState)("");
  const [notice, setNotice] = (0, import_react11.useState)("");
  const [selectedId, setSelectedId] = (0, import_react11.useState)(() => route && route.arg || readEndpointIdFromHash());
  const [collapsed, setCollapsed] = (0, import_react11.useState)({});
  const [view, setView] = (0, import_react11.useState)("doc");
  const [activeSec, setActiveSec] = (0, import_react11.useState)("sec-info");
  const [responseId, setResponseId] = (0, import_react11.useState)("");
  const [copied, setCopied] = (0, import_react11.useState)("");
  const [formOpen, setFormOpen] = (0, import_react11.useState)(false);
  const [treeQuery, setTreeQuery] = (0, import_react11.useState)("");
  const [form, setForm] = (0, import_react11.useState)({ name: "", method: "GET", url: "", folderId: "" });
  const [editDraft, setEditDraft] = (0, import_react11.useState)(null);
  const [pendingDelete, setPendingDelete] = (0, import_react11.useState)("");
  const [saving, setSaving] = (0, import_react11.useState)(false);
  const [ctxMenu, setCtxMenu] = (0, import_react11.useState)(null);
  const [treeForm, setTreeForm] = (0, import_react11.useState)(null);
  const [confirmDelete, setConfirmDelete] = (0, import_react11.useState)(null);
  const [treeNotice, setTreeNotice] = (0, import_react11.useState)("");
  const [treeBad, setTreeBad] = (0, import_react11.useState)(false);
  (0, import_react11.useEffect)(() => {
    const storage = apiRef && apiRef.storage;
    if (!storage || typeof storage.listProjects !== "function") {
      setProject(MOCK_PROJECT2);
      setIsMock(true);
      return void 0;
    }
    let cancelled = false;
    Promise.resolve().then(() => storage.listProjects()).then((list) => {
      if (cancelled) return;
      setProjects(Array.isArray(list) ? list : []);
      setIsMock(false);
    }).catch((err) => {
      if (cancelled) return;
      setProject(MOCK_PROJECT2);
      setIsMock(true);
      setError("\u8BFB\u53D6\u9879\u76EE\u5217\u8868\u5931\u8D25\uFF1A" + errText2(err));
    });
    return () => {
      cancelled = true;
    };
  }, [apiRef]);
  (0, import_react11.useEffect)(() => {
    if (typeof window === "undefined") return void 0;
    const onHash = () => setSelectedId(readEndpointIdFromHash());
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, []);
  const newQueryHandledRef = (0, import_react11.useRef)("");
  (0, import_react11.useEffect)(() => {
    const query = route && typeof route.query === "string" ? route.query : "";
    const wants = query.includes("new=1") || query.includes("newFolder=1");
    if (!wants || isMock || !project || !project.id) return;
    if (newQueryHandledRef.current === query) return;
    newQueryHandledRef.current = query;
    const storage = apiRef && apiRef.storage;
    if (!storage || typeof storage.saveEndpoint !== "function") return;
    if (query.includes("newFolder=1")) {
      if (typeof storage.saveFolder !== "function") return;
      Promise.resolve().then(() => storage.saveFolder(project.id, { name: "\u65B0\u5EFA\u76EE\u5F55" })).then(() => {
        setError("");
      }).catch((err) => setError("\u65B0\u5EFA\u76EE\u5F55\u5931\u8D25\uFF1A" + (err && err.message ? err.message : String(err))));
    } else {
      Promise.resolve().then(() => storage.saveEndpoint(project.id, { name: "\u65B0\u5EFA\u63A5\u53E3", method: "GET", url: "" })).then((saved) => {
        setError("");
        if (saved && saved.id) pick(saved.id);
      }).catch((err) => setError("\u65B0\u5EFA\u63A5\u53E3\u5931\u8D25\uFF1A" + (err && err.message ? err.message : String(err))));
    }
    if (typeof window !== "undefined" && /#\?|new=|newFolder=/.test(window.location.hash)) {
      window.location.hash = "#/doc" + (selectedId ? "/" + encodeURIComponent(selectedId) : "");
    }
  }, [project && project.id, isMock, route && route.query]);
  const endpoints = (0, import_react11.useMemo)(() => Array.isArray(project && project.endpoints) ? project.endpoints : [], [project]);
  const folders = (0, import_react11.useMemo)(() => Array.isArray(project && project.folders) ? project.folders : [], [project]);
  const filteredProject = (0, import_react11.useMemo)(() => {
    if (!project) return project;
    const kw = treeQuery.trim().toLowerCase();
    if (!kw) return project;
    const keep = endpoints.filter((e) => String(e.name || "").toLowerCase().includes(kw) || String(e.url || "").toLowerCase().includes(kw) || String(e.method || "").toLowerCase().includes(kw));
    return { ...project, endpoints: keep };
  }, [project, endpoints, treeQuery]);
  const ep = endpoints.find((e) => e.id === selectedId) || endpoints[0] || null;
  const epId = ep ? ep.id : "";
  (0, import_react11.useEffect)(() => {
    setEditDraft(ep ? {
      name: ep.name || "",
      method: ep.method || "GET",
      url: ep.url || "",
      folderId: ep.folderId || "",
      status: ep.status || "developing",
      description: ep.description || ""
    } : null);
    setPendingDelete("");
  }, [epId]);
  const responses = (0, import_react11.useMemo)(() => {
    const list = Array.isArray(ep && ep.responses) ? ep.responses.filter((r) => r && r.enabled !== false) : [];
    return list;
  }, [ep]);
  const activeResponse = (0, import_react11.useMemo)(() => {
    const found = responses.find((r) => r.id === responseId);
    if (found) return found;
    return responses.find((r) => r.isDefault) || responses[0] || null;
  }, [responses, responseId]);
  const baseUrl = (0, import_react11.useMemo)(() => {
    const envs = Array.isArray(project && project.environments) ? project.environments : [];
    const def = envs.find((e) => e.isDefault) || envs[0];
    return def && def.baseUrl ? def.baseUrl : "";
  }, [project]);
  const caseRows = (0, import_react11.useMemo)(() => {
    const all = Array.isArray(project && project.testCases) ? project.testCases : [];
    return all.filter((c) => c && c.endpointId === epId);
  }, [project, epId]);
  const canSave = Boolean(apiRef && apiRef.storage && typeof apiRef.storage.saveEndpoint === "function");
  const canDelete = Boolean(apiRef && apiRef.storage && typeof apiRef.storage.deleteEndpoint === "function");
  const canSaveResponse = Boolean(apiRef && apiRef.storage && typeof apiRef.storage.saveResponse === "function");
  const statusLabel = ep ? STATUS_LABEL[ep.status] || ep.status || "" : "";
  const openProject = (id) => {
    setProjectId(id);
    setError("");
    setNotice("");
    setPendingDelete("");
    setView("doc");
    const storage = apiRef && apiRef.storage;
    if (!id) {
      setProject(null);
      return;
    }
    if (!storage || typeof storage.getProject !== "function") return;
    Promise.resolve().then(() => storage.getProject(id)).then((data) => {
      if (!data) return;
      setProject(data);
      setIsMock(false);
      const list = Array.isArray(data.endpoints) ? data.endpoints : [];
      const want = selectedId && list.some((e) => e.id === selectedId) ? selectedId : list[0] ? list[0].id : "";
      setSelectedId(want);
    }).catch((err) => setError("\u8BFB\u53D6\u9879\u76EE\u5931\u8D25\uFF1A" + errText2(err)));
  };
  const pick = (endpointId) => {
    setSelectedId(endpointId);
    setResponseId("");
    setPendingDelete("");
    if (typeof window !== "undefined") window.location.hash = "#/doc/" + encodeURIComponent(endpointId);
  };
  const jump = (secId) => {
    setActiveSec(secId);
    if (typeof document === "undefined") return;
    const el = document.getElementById(secId);
    if (el && typeof el.scrollIntoView === "function") el.scrollIntoView({ behavior: "smooth", block: "start" });
  };
  const copyCurl = () => {
    const text = buildCurl(ep, baseUrl);
    const fail = () => setCopied("\u590D\u5236\u5931\u8D25\uFF1A\u526A\u8D34\u677F\u4E0D\u53EF\u7528");
    try {
      if (typeof navigator !== "undefined" && navigator.clipboard && navigator.clipboard.writeText) {
        Promise.resolve(navigator.clipboard.writeText(text)).then(() => setCopied("\u5DF2\u590D\u5236")).catch(fail);
        return;
      }
    } catch {
    }
    fail();
  };
  const persist = (nextEp, okText) => {
    const storage = apiRef && apiRef.storage;
    if (!project) {
      setError("\u4FDD\u5B58\u5931\u8D25\uFF1A\u8BF7\u5148\u5728\u5DE6\u4FA7\u9009\u62E9\u9879\u76EE");
      return;
    }
    if (!storage || typeof storage.saveEndpoint !== "function") {
      if (isMock) {
        setProject((prev) => prev ? { ...prev, endpoints: upsertEndpoint(prev.endpoints, nextEp) } : prev);
        setSelectedId(nextEp.id || selectedId);
        setNotice(okText + "\uFF08\u793A\u4F8B\u6570\u636E\uFF1A\u672C\u5730\u672A\u843D\u76D8\uFF09");
        setError("");
      } else {
        setError("\u4FDD\u5B58\u5931\u8D25\uFF1Astorage.saveEndpoint \u4E0D\u53EF\u7528");
      }
      return;
    }
    setSaving(true);
    Promise.resolve().then(() => storage.saveEndpoint(project.id, nextEp)).then((saved) => {
      const final = saved && saved.id ? saved : nextEp;
      setProject((prev) => prev ? { ...prev, endpoints: upsertEndpoint(prev.endpoints, final) } : prev);
      setSelectedId(final.id || selectedId);
      setNotice(okText);
      setError("");
    }).catch((err) => setError("\u4FDD\u5B58\u5931\u8D25\uFF1A" + errText2(err))).finally(() => setSaving(false));
  };
  const createEndpoint = () => {
    const url = String(form.url || "").trim();
    if (!url) {
      setError("\u65B0\u5EFA\u5931\u8D25\uFF1A\u8DEF\u5F84\u4E0D\u80FD\u4E3A\u7A7A");
      return;
    }
    const next = {
      ...blankEndpoint(form.folderId || null),
      name: String(form.name || "").trim() || form.method + " " + url,
      method: form.method,
      url
    };
    persist(next, "\u5DF2\u65B0\u5EFA\u63A5\u53E3\uFF1A" + next.name);
    setFormOpen(false);
    setForm({ name: "", method: "GET", url: "", folderId: "" });
  };
  const saveSettings = () => {
    if (!ep || !editDraft) return;
    persist({
      ...ep,
      name: String(editDraft.name || "").trim() || ep.name,
      method: editDraft.method,
      url: String(editDraft.url || "").trim(),
      folderId: editDraft.folderId || null,
      status: editDraft.status,
      description: editDraft.description
    }, "\u5DF2\u4FDD\u5B58\u63A5\u53E3\u8BBE\u7F6E");
  };
  const stageDraft = () => {
    if (!ep) return;
    try {
      if (typeof localStorage === "undefined") throw new Error("\u5F53\u524D\u73AF\u5883\u4E0D\u652F\u6301 localStorage");
      localStorage.setItem(DRAFT_KEY, JSON.stringify(draftOf(ep)));
      setNotice("\u5DF2\u6682\u5B58\u5230\u672C\u5730\u8349\u7A3F\uFF08\u4E0D\u843D\u76D8\u9879\u76EE\uFF09\uFF1A" + ep.name);
      setError("");
    } catch (err) {
      setError("\u6682\u5B58\u5931\u8D25\uFF1A" + errText2(err));
    }
  };
  const requestDelete = () => {
    if (!ep) return;
    if (pendingDelete !== ep.id) {
      setPendingDelete(ep.id);
      setNotice("\u518D\u70B9\u4E00\u6B21\u300C\u786E\u8BA4\u5220\u9664\u300D\u5220\u9664\u63A5\u53E3\uFF1A" + ep.name);
      return;
    }
    const storage = apiRef && apiRef.storage;
    const after = () => {
      setProject((prev) => prev ? { ...prev, endpoints: (prev.endpoints || []).filter((e) => e.id !== ep.id) } : prev);
      setSelectedId("");
      setPendingDelete("");
      setNotice("\u5DF2\u5220\u9664\u63A5\u53E3\uFF1A" + ep.name);
      setError("");
    };
    if (!storage || typeof storage.deleteEndpoint !== "function") {
      if (isMock) {
        after();
        return;
      }
      setError("\u5220\u9664\u5931\u8D25\uFF1Astorage.deleteEndpoint \u4E0D\u53EF\u7528");
      return;
    }
    Promise.resolve().then(() => storage.deleteEndpoint(project.id, ep.id)).then(after).catch((err) => setError("\u5220\u9664\u5931\u8D25\uFF1A" + errText2(err)));
  };
  const patchResponse = (patch) => {
    if (!ep || !activeResponse) return;
    const next = { ...activeResponse, ...patch };
    const list = (Array.isArray(ep.responses) ? ep.responses : []).map((r) => r.id === next.id ? next : r);
    setProject((prev) => ({
      ...prev,
      endpoints: (prev.endpoints || []).map((e) => e.id === ep.id ? { ...e, responses: list } : e)
    }));
  };
  const saveResponse = () => {
    const storage = apiRef && apiRef.storage;
    if (!storage || typeof storage.saveResponse !== "function" || !project || !ep || !activeResponse) {
      setError("\u4FDD\u5B58\u5931\u8D25\uFF1Astorage.saveResponse \u4E0D\u53EF\u7528");
      return;
    }
    Promise.resolve().then(() => storage.saveResponse(project.id, ep.id, activeResponse)).then(() => {
      setNotice("\u5DF2\u4FDD\u5B58\u54CD\u5E94\uFF1A" + (activeResponse.name || activeResponse.code));
      setError("");
    }).catch((err) => setError("\u4FDD\u5B58\u54CD\u5E94\u5931\u8D25\uFF1A" + errText2(err)));
  };
  const setTreeMsg = (text, bad = false) => {
    setTreeNotice(text);
    setTreeBad(Boolean(bad));
  };
  const handleMove = (op) => {
    if (!op || !op.id) return;
    setProject((prev) => applyMoveOp(prev, op));
    const storage = apiRef && apiRef.storage;
    if (!storage || typeof storage.moveNode !== "function" || !project || !project.id) {
      setTreeMsg("\u6392\u5E8F\u4FDD\u5B58\u5931\u8D25\uFF1Astorage.moveNode \u4E0D\u53EF\u7528\uFF0C\u6392\u5E8F\u4EC5\u4FDD\u5B58\u5728\u9875\u9762\u5185", true);
      return;
    }
    Promise.resolve().then(() => storage.moveNode(project.id, op)).then(() => setTreeMsg("")).catch((err) => {
      setTreeMsg("\u6392\u5E8F\u4FDD\u5B58\u5931\u8D25\uFF1A" + errText2(err), true);
      if (typeof storage.getProject === "function") {
        Promise.resolve().then(() => storage.getProject(project.id)).then((data) => {
          if (data) setProject(data);
        }).catch(() => {
        });
      }
    });
  };
  const openCtxMenu = (kind, id, x, y) => {
    setConfirmDelete(null);
    setTreeForm(null);
    setCtxMenu({ kind, id, x, y });
  };
  const startTreeForm = (form2) => {
    setCtxMenu(null);
    setConfirmDelete(null);
    setTreeForm(form2);
  };
  const confirmTreeForm = () => {
    const storage = apiRef && apiRef.storage;
    if (!treeForm) return;
    const name = String(treeForm.name || "").trim();
    if (!name) {
      setTreeMsg("\u540D\u79F0\u4E0D\u80FD\u4E3A\u7A7A", true);
      return;
    }
    const pid = project && project.id;
    const need = (fn, label) => {
      if (!storage || typeof storage[fn] !== "function" || !pid) {
        setTreeMsg("\u4FDD\u5B58\u5931\u8D25\uFF1Astorage." + label + " \u4E0D\u53EF\u7528", true);
        return true;
      }
      return false;
    };
    const folders2 = Array.isArray(project.folders) ? project.folders : [];
    const endpoints2 = Array.isArray(project.endpoints) ? project.endpoints : [];
    if (treeForm.mode === "newFolder") {
      if (need("saveFolder", "saveFolder")) return;
      const parentId = treeForm.parentId == null || treeForm.parentId === "" ? null : treeForm.parentId;
      Promise.resolve().then(() => storage.saveFolder(pid, { name, parentId })).then((saved) => {
        setProject((prev) => ({ ...prev, folders: [...prev.folders || [], saved] }));
        setTreeForm(null);
        setTreeMsg("\u5DF2\u65B0\u5EFA\u76EE\u5F55\uFF1A" + name);
      }).catch((err) => setTreeMsg("\u65B0\u5EFA\u76EE\u5F55\u5931\u8D25\uFF1A" + errText2(err), true));
      return;
    }
    if (treeForm.mode === "newEndpoint") {
      if (need("saveEndpoint", "saveEndpoint")) return;
      const folderId = treeForm.parentId == null || treeForm.parentId === "" ? null : treeForm.parentId;
      Promise.resolve().then(() => storage.saveEndpoint(pid, { name, method: treeForm.method || "GET", folderId, url: "", protocol: "http" })).then((saved) => {
        setProject((prev) => ({ ...prev, endpoints: [...prev.endpoints || [], saved] }));
        setTreeForm(null);
        setTreeMsg("\u5DF2\u65B0\u5EFA\u63A5\u53E3\uFF1A" + name);
      }).catch((err) => setTreeMsg("\u65B0\u5EFA\u63A5\u53E3\u5931\u8D25\uFF1A" + errText2(err), true));
      return;
    }
    if (treeForm.kind === "folder") {
      const folder = folders2.find((f) => f.id === treeForm.id);
      if (!folder) {
        setTreeMsg("\u76EE\u5F55\u4E0D\u5B58\u5728\uFF1A" + treeForm.id, true);
        return;
      }
      if (need("saveFolder", "saveFolder")) return;
      Promise.resolve().then(() => storage.saveFolder(pid, { ...folder, name })).then((saved) => {
        setProject((prev) => ({
          ...prev,
          folders: (prev.folders || []).map((f) => f.id === saved.id ? saved : f)
        }));
        setTreeForm(null);
        setTreeMsg("\u5DF2\u91CD\u547D\u540D\u76EE\u5F55\uFF1A" + name);
      }).catch((err) => setTreeMsg("\u91CD\u547D\u540D\u5931\u8D25\uFF1A" + errText2(err), true));
      return;
    }
    const endpoint = endpoints2.find((e) => e.id === treeForm.id);
    if (!endpoint) {
      setTreeMsg("\u63A5\u53E3\u4E0D\u5B58\u5728\uFF1A" + treeForm.id, true);
      return;
    }
    if (need("saveEndpoint", "saveEndpoint")) return;
    Promise.resolve().then(() => storage.saveEndpoint(pid, { ...endpoint, name })).then((saved) => {
      setProject((prev) => ({
        ...prev,
        endpoints: (prev.endpoints || []).map((e) => e.id === saved.id ? saved : e)
      }));
      setTreeForm(null);
      setTreeMsg("\u5DF2\u91CD\u547D\u540D\u63A5\u53E3\uFF1A" + name);
    }).catch((err) => setTreeMsg("\u91CD\u547D\u540D\u5931\u8D25\uFF1A" + errText2(err), true));
  };
  const requestTreeDelete = (kind, id, label) => {
    setCtxMenu(null);
    setTreeForm(null);
    setConfirmDelete({ kind, id, label: label || id });
  };
  const doDelete = () => {
    const storage = apiRef && apiRef.storage;
    if (!confirmDelete) return;
    const pid = project && project.id;
    if (!storage || !pid) {
      setTreeMsg("\u5220\u9664\u5931\u8D25\uFF1Astorage \u4E0D\u53EF\u7528", true);
      return;
    }
    const isFolder = confirmDelete.kind === "folder";
    const fn = isFolder ? "deleteFolder" : "deleteEndpoint";
    if (typeof storage[fn] !== "function") {
      setTreeMsg("\u5220\u9664\u5931\u8D25\uFF1Astorage." + fn + " \u4E0D\u53EF\u7528", true);
      return;
    }
    const { kind, id, label } = confirmDelete;
    setConfirmDelete(null);
    Promise.resolve().then(() => storage[fn](pid, id)).then(() => {
      setProject((prev) => isFolder ? { ...prev, folders: (prev.folders || []).filter((f) => f.id !== id) } : { ...prev, endpoints: (prev.endpoints || []).filter((e) => e.id !== id) });
      if (!isFolder && ep && ep.id === id) setSelectedId("");
      setTreeMsg("\u5DF2\u5220\u9664" + (kind === "folder" ? "\u76EE\u5F55" : "\u63A5\u53E3") + "\uFF1A" + label);
    }).catch((err) => setTreeMsg("\u5220\u9664\u5931\u8D25\uFF1A" + errText2(err), true));
  };
  const copyEndpointUrl = (endpointId) => {
    const endpoints2 = Array.isArray(project.endpoints) ? project.endpoints : [];
    const target = endpoints2.find((e) => e.id === endpointId);
    const url = target ? String(target.url || "") : "";
    setCtxMenu(null);
    if (typeof navigator === "undefined" || !navigator.clipboard || typeof navigator.clipboard.writeText !== "function") {
      setTreeMsg("\u590D\u5236\u5931\u8D25\uFF1A\u526A\u8D34\u677F\u4E0D\u53EF\u7528", true);
      return;
    }
    Promise.resolve(navigator.clipboard.writeText(url)).then(() => setTreeMsg("\u5DF2\u590D\u5236 URL")).catch((err) => setTreeMsg("\u590D\u5236\u5931\u8D25\uFF1A" + errText2(err), true));
  };
  const ctxItems = (0, import_react11.useMemo)(() => {
    if (!ctxMenu) return [];
    const folders2 = Array.isArray(project.folders) ? project.folders : [];
    const endpoints2 = Array.isArray(project.endpoints) ? project.endpoints : [];
    if (ctxMenu.kind === "folder") {
      const folder = folders2.find((f) => f.id === ctxMenu.id);
      if (!folder) return [];
      return [
        { label: "\u65B0\u5EFA\u5B50\u76EE\u5F55", onClick: () => startTreeForm({ mode: "newFolder", parentId: folder.id, name: "", kind: "", id: "", method: "GET" }) },
        { label: "\u65B0\u5EFA\u63A5\u53E3", onClick: () => startTreeForm({ mode: "newEndpoint", parentId: folder.id, name: "", kind: "", id: "", method: "GET" }) },
        { label: "\u91CD\u547D\u540D", onClick: () => startTreeForm({ mode: "rename", kind: "folder", id: folder.id, parentId: null, name: folder.name || "", method: "GET" }) },
        { divider: true },
        { label: "\u5220\u9664", danger: true, onClick: () => requestTreeDelete("folder", folder.id, folder.name || folder.id) }
      ];
    }
    if (ctxMenu.kind === "endpoint") {
      const target = endpoints2.find((e) => e.id === ctxMenu.id);
      if (!target) return [];
      return [
        { label: "\u5728\u8C03\u8BD5\u9875\u6253\u5F00", onClick: () => {
          setCtxMenu(null);
          if (typeof window !== "undefined") window.location.hash = "#/debug";
        } },
        { label: "\u590D\u5236 URL", onClick: () => copyEndpointUrl(target.id) },
        { label: "\u91CD\u547D\u540D", onClick: () => startTreeForm({ mode: "rename", kind: "endpoint", id: target.id, parentId: null, name: target.name || "", method: target.method || "GET" }) },
        { divider: true },
        { label: "\u5220\u9664", danger: true, onClick: () => requestTreeDelete("endpoint", target.id, target.name || target.id) }
      ];
    }
    return [
      { label: "\u65B0\u5EFA\u76EE\u5F55", onClick: () => startTreeForm({ mode: "newFolder", parentId: null, name: "", kind: "", id: "", method: "GET" }) },
      { label: "\u65B0\u5EFA\u63A5\u53E3", onClick: () => startTreeForm({ mode: "newEndpoint", parentId: null, name: "", kind: "", id: "", method: "GET" }) }
    ];
  }, [ctxMenu, project, ep]);
  const tree = /* @__PURE__ */ (0, import_react.createElement)(
    FolderTree,
    {
      project: filteredProject,
      activeEndpointId: epId,
      collapsed,
      onPick: pick,
      onToggle: (folderId) => setCollapsed((prev) => ({ ...prev, [folderId]: !prev[folderId] })),
      onMove: handleMove,
      onContextMenu: openCtxMenu
    }
  );
  const treeFormNode = treeForm ? /* @__PURE__ */ (0, import_react.createElement)("div", { className: "pp-toolbar-inline", "data-tree-form": "true", style: { marginBottom: "var(--sp-2)" } }, treeForm.mode === "newEndpoint" ? /* @__PURE__ */ (0, import_react.createElement)(
    "select",
    {
      className: "pp-select pp-input-sm",
      value: treeForm.method || "GET",
      onChange: (e) => setTreeForm((prev) => ({ ...prev, method: e.target.value })),
      "aria-label": "\u8BF7\u6C42\u65B9\u6CD5"
    },
    TREE_METHODS.map((m) => /* @__PURE__ */ (0, import_react.createElement)("option", { key: m, value: m }, m))
  ) : null, /* @__PURE__ */ (0, import_react.createElement)(
    "input",
    {
      className: "pp-input pp-input-sm",
      style: { flex: 1, minWidth: 0 },
      placeholder: treeForm.mode === "newFolder" ? "\u76EE\u5F55\u540D\u79F0" : treeForm.mode === "newEndpoint" ? "\u63A5\u53E3\u540D\u79F0" : "\u65B0\u540D\u79F0",
      value: treeForm.name || "",
      onChange: (e) => setTreeForm((prev) => ({ ...prev, name: e.target.value })),
      onKeyDown: (e) => {
        if (e.key === "Enter") confirmTreeForm();
        else if (e.key === "Escape") setTreeForm(null);
      },
      "aria-label": "\u540D\u79F0"
    }
  ), /* @__PURE__ */ (0, import_react.createElement)("button", { className: "pp-btn pp-btn-sm pp-btn-primary", onClick: confirmTreeForm }, "\u786E\u5B9A"), /* @__PURE__ */ (0, import_react.createElement)("button", { className: "pp-btn pp-btn-sm", onClick: () => setTreeForm(null) }, "\u53D6\u6D88")) : null;
  const confirmDeleteNode = confirmDelete ? /* @__PURE__ */ (0, import_react.createElement)("div", { className: "pp-toolbar-inline", "data-confirm-delete": "true", style: { marginBottom: "var(--sp-2)" } }, /* @__PURE__ */ (0, import_react.createElement)("span", { className: "pp-meta" }, "\u786E\u8BA4\u5220\u9664\u300C", confirmDelete.label, "\u300D\uFF1F"), /* @__PURE__ */ (0, import_react.createElement)("button", { className: "pp-btn pp-btn-sm pp-btn-danger", onClick: doDelete }, "\u5220\u9664"), /* @__PURE__ */ (0, import_react.createElement)("button", { className: "pp-btn pp-btn-sm", onClick: () => setConfirmDelete(null) }, "\u53D6\u6D88")) : null;
  const formBlock = /* @__PURE__ */ (0, import_react.createElement)("div", { className: "pp-card", style: { margin: "var(--sp-2)" } }, /* @__PURE__ */ (0, import_react.createElement)("div", { className: "pp-card-title" }, "\u65B0\u5EFA\u63A5\u53E3"), /* @__PURE__ */ (0, import_react.createElement)("div", { className: "pp-form-grid" }, /* @__PURE__ */ (0, import_react.createElement)("label", { className: "pp-form-label" }, "\u540D\u79F0"), /* @__PURE__ */ (0, import_react.createElement)(
    "input",
    {
      className: "pp-input pp-input-sm",
      placeholder: "\u67E5\u8BE2\u8BA2\u5355\u5217\u8868",
      value: form.name,
      onChange: (e) => setForm({ ...form, name: e.target.value })
    }
  ), /* @__PURE__ */ (0, import_react.createElement)("label", { className: "pp-form-label" }, "\u65B9\u6CD5"), /* @__PURE__ */ (0, import_react.createElement)(
    "select",
    {
      className: "pp-select pp-input-sm",
      value: form.method,
      onChange: (e) => setForm({ ...form, method: e.target.value })
    },
    METHODS.map((m) => /* @__PURE__ */ (0, import_react.createElement)("option", { key: m, value: m }, m))
  ), /* @__PURE__ */ (0, import_react.createElement)("label", { className: "pp-form-label" }, "\u8DEF\u5F84"), /* @__PURE__ */ (0, import_react.createElement)(
    "input",
    {
      className: "pp-input pp-input-sm pp-input-mono",
      placeholder: "/api/v1/orders",
      value: form.url,
      onChange: (e) => setForm({ ...form, url: e.target.value })
    }
  ), /* @__PURE__ */ (0, import_react.createElement)("label", { className: "pp-form-label" }, "\u76EE\u5F55"), /* @__PURE__ */ (0, import_react.createElement)(
    "select",
    {
      className: "pp-select pp-input-sm",
      value: form.folderId,
      onChange: (e) => setForm({ ...form, folderId: e.target.value })
    },
    /* @__PURE__ */ (0, import_react.createElement)("option", { value: "" }, "\uFF08\u4E0D\u5F52\u7C7B\uFF09"),
    folders.map((f) => /* @__PURE__ */ (0, import_react.createElement)("option", { key: f.id, value: f.id }, f.name || f.id))
  )), /* @__PURE__ */ (0, import_react.createElement)("div", { className: "pp-toolbar-inline", style: { marginTop: "var(--sp-2)" } }, /* @__PURE__ */ (0, import_react.createElement)("button", { className: "pp-btn pp-btn-primary pp-btn-sm", onClick: createEndpoint, disabled: saving || !String(form.url || "").trim() }, "\u4FDD\u5B58\u63A5\u53E3"), /* @__PURE__ */ (0, import_react.createElement)("span", { className: "pp-meta" }, "\u4FDD\u5B58\u540E\u51FA\u73B0\u5728\u5DE6\u4FA7\u76EE\u5F55\u6811")));
  const sidePanel = /* @__PURE__ */ (0, import_react.createElement)("nav", { className: "pp-panel", "aria-label": "\u63A5\u53E3\u76EE\u5F55" }, /* @__PURE__ */ (0, import_react.createElement)("div", { className: "pp-sider-title" }, /* @__PURE__ */ (0, import_react.createElement)("span", { className: "pp-sider-title-name" }, project && project.name || "\u9ED8\u8BA4\u9879\u76EE"), /* @__PURE__ */ (0, import_react.createElement)("span", { className: "pp-sider-title-tag" }, endpoints.length + " \u4E2A\u63A5\u53E3")), /* @__PURE__ */ (0, import_react.createElement)("div", { className: "pp-sider-tree" }, treeFormNode, confirmDeleteNode, treeNotice ? /* @__PURE__ */ (0, import_react.createElement)("p", { className: "pp-note " + (treeBad ? "pp-note-bad" : "pp-note-ok"), "data-tree-notice": "true" }, treeNotice) : null, /* @__PURE__ */ (0, import_react.createElement)("div", { className: "pp-sider-head" }, /* @__PURE__ */ (0, import_react.createElement)(
    "input",
    {
      className: "pp-input pp-input-sm",
      type: "search",
      value: treeQuery,
      placeholder: "\u641C\u7D22\u63A5\u53E3\u540D\u79F0 / \u8DEF\u5F84",
      "aria-label": "\u641C\u7D22\u63A5\u53E3\u540D\u79F0 / \u8DEF\u5F84",
      onChange: (e) => setTreeQuery(e.target.value)
    }
  ), /* @__PURE__ */ (0, import_react.createElement)(
    "button",
    {
      className: "pp-btn pp-btn-sm pp-btn-primary",
      onClick: () => {
        setFormOpen(!formOpen);
        setNotice("");
      },
      disabled: !project,
      title: project ? "" : "\u5148\u9009\u62E9\u9879\u76EE"
    },
    formOpen ? "\u53D6\u6D88" : "+ \u65B0\u5EFA"
  )), /* @__PURE__ */ (0, import_react.createElement)("div", { className: "pp-toolbar-inline" }, /* @__PURE__ */ (0, import_react.createElement)(
    "select",
    {
      className: "pp-select pp-input-sm",
      value: projectId,
      onChange: (e) => openProject(e.target.value),
      "aria-label": "\u5F53\u524D\u9879\u76EE"
    },
    /* @__PURE__ */ (0, import_react.createElement)("option", { value: "" }, projects.length ? "\u8BF7\u9009\u62E9\u9879\u76EE" : "\u6682\u65E0\u9879\u76EE"),
    projects.map((p) => /* @__PURE__ */ (0, import_react.createElement)("option", { key: p.id, value: p.id }, p.name || p.id))
  )), formOpen ? formBlock : null, project ? tree : /* @__PURE__ */ (0, import_react.createElement)("p", { className: "pp-meta" }, isMock ? "\u793A\u4F8B\u6570\u636E\uFF1A\u672A\u6CE8\u5165 api\uFF0C\u4F7F\u7528\u6587\u4EF6\u5185\u9879\u76EE" : "\u9009\u62E9\u9879\u76EE\u540E\u663E\u793A\u63A5\u53E3\u76EE\u5F55")));
  const docHead = /* @__PURE__ */ (0, import_react.createElement)("div", { className: "pp-doc-head" }, /* @__PURE__ */ (0, import_react.createElement)("span", { className: "pp-doc-title" }, ep ? ep.name : "\u63A5\u53E3\u6587\u6863"), /* @__PURE__ */ (0, import_react.createElement)("div", { className: "pp-overview-actions" }, copied ? /* @__PURE__ */ (0, import_react.createElement)("span", { className: "pp-note " + (copied === "\u5DF2\u590D\u5236" ? "pp-note-ok" : "pp-note-bad") }, copied) : null, statusLabel ? /* @__PURE__ */ (0, import_react.createElement)("span", { className: "pp-pill " + (STATUS_TONE[ep.status] || "pp-pill-accent") }, statusLabel) : null, ep ? /* @__PURE__ */ (0, import_react.createElement)("button", { className: "pp-btn pp-btn-sm", onClick: copyCurl }, "\u590D\u5236\u4E3A cURL") : null, ep ? /* @__PURE__ */ (0, import_react.createElement)("span", { className: "pp-send-bar" }, /* @__PURE__ */ (0, import_react.createElement)(
    "button",
    {
      className: "pp-btn pp-btn-sm pp-btn-primary",
      onClick: () => gotoDebug(projectId, ep.id)
    },
    "\u53D1\u9001"
  ), /* @__PURE__ */ (0, import_react.createElement)("button", { className: "pp-btn pp-btn-sm", onClick: stageDraft, title: "\u6682\u5B58\u5230\u672C\u5730\u8349\u7A3F\uFF0C\u4E0D\u843D\u76D8\u9879\u76EE" }, "\u6682\u5B58"), /* @__PURE__ */ (0, import_react.createElement)("button", { className: "pp-btn pp-btn-sm", onClick: saveSettings, disabled: saving, title: "\u4FDD\u5B58\u4E3A\u7528\u4F8B\uFF08\u843D\u76D8\u4E3A\u63A5\u53E3\uFF09" }, "\u4FDD\u5B58\u4E3A\u7528\u4F8B")) : null, ep ? /* @__PURE__ */ (0, import_react.createElement)("button", { className: "pp-btn pp-btn-sm pp-btn-danger", onClick: requestDelete }, pendingDelete === ep.id ? "\u786E\u8BA4\u5220\u9664" : "\u5220\u9664\u63A5\u53E3") : null));
  const viewTabs = /* @__PURE__ */ (0, import_react.createElement)("div", { className: "pp-tabs pp-tabs-lg" }, VIEWS.map((v) => /* @__PURE__ */ (0, import_react.createElement)("button", { key: v.id, className: "pp-tab", "data-active": view === v.id, onClick: () => setView(v.id) }, v.label)));
  const anchorBar = /* @__PURE__ */ (0, import_react.createElement)("div", { className: "pp-anchor-bar", role: "navigation", "aria-label": "\u672C\u9875\u76EE\u5F55" }, ANCHORS.map((t) => /* @__PURE__ */ (0, import_react.createElement)(
    "a",
    {
      key: t.id,
      className: "pp-anchor-chip",
      "data-active": activeSec === t.id,
      onClick: (e) => {
        e.preventDefault();
        jump(t.id);
      },
      href: "#/doc/" + encodeURIComponent(epId)
    },
    t.label
  )));
  const docView = !ep ? null : /* @__PURE__ */ (0, import_react.createElement)("div", { className: "pp-page" }, /* @__PURE__ */ (0, import_react.createElement)("section", { id: "sec-info" }, /* @__PURE__ */ (0, import_react.createElement)("h1", { className: "pp-doc-h1" }, /* @__PURE__ */ (0, import_react.createElement)("span", { className: "pp-method", "data-method": ep.method }, ep.method), /* @__PURE__ */ (0, import_react.createElement)("span", { className: "pp-ellipsis" }, ep.name)), /* @__PURE__ */ (0, import_react.createElement)("p", { className: "pp-mono pp-muted", style: { margin: "0 0 var(--sp-2) 0" } }, ep.method, " ", ep.url), ep.protocol && ep.protocol === "websocket" ? /* @__PURE__ */ (0, import_react.createElement)("p", { className: "pp-meta" }, "\u534F\u8BAE WebSocket\uFF1A\u8C03\u8BD5\u9875\u5DF2\u652F\u6301\u771F\u5B9E\u8FDE\u63A5\uFF08\u8FDE\u63A5 / \u53D1\u9001 / \u6D88\u606F\u65E5\u5FD7 / \u65AD\u8D70\uFF09\uFF0C\u6587\u6863\u4EC5\u5C55\u793A\u5B9A\u4E49\u3002") : null, ep.protocol && ep.protocol !== "http" && ep.protocol !== "websocket" && ep.protocol !== "graphql" ? /* @__PURE__ */ (0, import_react.createElement)("p", { className: "pp-meta" }, "\u534F\u8BAE ", ep.protocol, "\uFF1A\u89C4\u5212\u4E2D\uFF08\u4EC5\u4FDD\u7559\u7C7B\u578B\u4F4D\uFF0C\u53D1\u9001\u56DE\u843D HTTP\uFF09") : null, /* @__PURE__ */ (0, import_react.createElement)("div", { style: { marginTop: "var(--sp-2)" } }, /* @__PURE__ */ (0, import_react.createElement)(Markdown, { text: ep.description }))), /* @__PURE__ */ (0, import_react.createElement)("section", { id: "sec-path", className: "pp-doc-section" }, /* @__PURE__ */ (0, import_react.createElement)("h2", { className: "pp-doc-h2" }, "Path \u53C2\u6570"), /* @__PURE__ */ (0, import_react.createElement)("div", { className: "pp-table-wrap" }, /* @__PURE__ */ (0, import_react.createElement)(ParamTable, { rows: ep.pathParams, readOnly: true, emptyText: "\u65E0 Path \u53C2\u6570", emptyHint: "\u8DEF\u5F84\u91CC\u6CA1\u6709 {var} \u5360\u4F4D\u7B26" }))), /* @__PURE__ */ (0, import_react.createElement)("section", { id: "sec-params", className: "pp-doc-section" }, /* @__PURE__ */ (0, import_react.createElement)("h2", { className: "pp-doc-h2" }, "Query \u53C2\u6570"), /* @__PURE__ */ (0, import_react.createElement)("div", { className: "pp-table-wrap" }, /* @__PURE__ */ (0, import_react.createElement)(ParamTable, { rows: ep.params, readOnly: true, emptyText: "\u65E0 Query \u53C2\u6570" }))), /* @__PURE__ */ (0, import_react.createElement)("section", { id: "sec-headers", className: "pp-doc-section" }, /* @__PURE__ */ (0, import_react.createElement)("h2", { className: "pp-doc-h2" }, "\u8BF7\u6C42\u5934"), /* @__PURE__ */ (0, import_react.createElement)("div", { className: "pp-table-wrap" }, /* @__PURE__ */ (0, import_react.createElement)(ParamTable, { rows: ep.headers, readOnly: true, emptyText: "\u65E0\u8BF7\u6C42\u5934" }))), /* @__PURE__ */ (0, import_react.createElement)("section", { id: "sec-cookies", className: "pp-doc-section" }, /* @__PURE__ */ (0, import_react.createElement)("h2", { className: "pp-doc-h2" }, "Cookies"), /* @__PURE__ */ (0, import_react.createElement)("div", { className: "pp-table-wrap" }, /* @__PURE__ */ (0, import_react.createElement)(ParamTable, { rows: ep.cookies, readOnly: true, emptyText: "\u65E0 Cookies" }))), /* @__PURE__ */ (0, import_react.createElement)("section", { id: "sec-body", className: "pp-doc-section" }, /* @__PURE__ */ (0, import_react.createElement)("h2", { className: "pp-doc-h2" }, "\u8BF7\u6C42\u4F53\uFF08", ep.body && ep.body.type ? ep.body.type : "none", "\uFF09"), ep.body && ep.body.content ? /* @__PURE__ */ (0, import_react.createElement)(JsonEditor, { value: ep.body.content, readOnly: true, rows: 8 }) : /* @__PURE__ */ (0, import_react.createElement)(EmptyState, { text: "\u65E0\u8BF7\u6C42\u4F53" }), ep.body && ep.body.type && BODY_TYPES.indexOf(ep.body.type) < 0 ? /* @__PURE__ */ (0, import_react.createElement)("p", { className: "pp-meta" }, "\u672A\u77E5 body \u7C7B\u578B\uFF1A", ep.body.type) : null), /* @__PURE__ */ (0, import_react.createElement)("section", { id: "sec-auth", className: "pp-doc-section" }, /* @__PURE__ */ (0, import_react.createElement)("h2", { className: "pp-doc-h2" }, "\u8BA4\u8BC1"), /* @__PURE__ */ (0, import_react.createElement)("p", { className: "pp-muted" }, AUTH_LABEL[ep.auth && ep.auth.type || "none"] || ep.auth && ep.auth.type), ep.auth && ep.auth.type === "apikey" ? /* @__PURE__ */ (0, import_react.createElement)("p", { className: "pp-mono" }, (ep.auth.key || "key") + " \u2192 " + (ep.auth.addTo === "query" ? "query" : "header")) : null), /* @__PURE__ */ (0, import_react.createElement)("section", { id: "sec-response", className: "pp-doc-section" }, /* @__PURE__ */ (0, import_react.createElement)("h2", { className: "pp-doc-h2" }, "\u54CD\u5E94\u5B9A\u4E49 / \u54CD\u5E94\u793A\u4F8B"), responses.length === 0 ? /* @__PURE__ */ (0, import_react.createElement)(EmptyState, { text: "\u5C1A\u672A\u5B9A\u4E49\u54CD\u5E94", hint: "\u5728\u8C03\u8BD5\u9875\u53D1\u9001\u540E\u4FDD\u5B58\u54CD\u5E94\u793A\u4F8B\uFF0C\u6216\u65B0\u589E\u54CD\u5E94" }) : /* @__PURE__ */ (0, import_react.createElement)("div", null, /* @__PURE__ */ (0, import_react.createElement)("div", { className: "pp-tabs" }, responses.map((r) => /* @__PURE__ */ (0, import_react.createElement)(
    "button",
    {
      key: r.id,
      className: "pp-tab",
      "data-active": Boolean(activeResponse) && r.id === activeResponse.id,
      onClick: () => setResponseId(r.id)
    },
    r.code,
    " ",
    r.name || ""
  ))), activeResponse ? /* @__PURE__ */ (0, import_react.createElement)("div", { style: { marginTop: "var(--sp-2)" } }, /* @__PURE__ */ (0, import_react.createElement)("div", { className: "pp-toolbar-inline", style: { marginBottom: "var(--sp-2)" } }, /* @__PURE__ */ (0, import_react.createElement)(StatusPill, { status: activeResponse.code, text: activeResponse.name || String(activeResponse.code) }), /* @__PURE__ */ (0, import_react.createElement)("span", { className: "pp-meta" }, activeResponse.contentType || "application/json"), activeResponse.isDefault ? /* @__PURE__ */ (0, import_react.createElement)("span", { className: "pp-pill pp-pill-accent" }, "\u9ED8\u8BA4") : null, canSaveResponse ? /* @__PURE__ */ (0, import_react.createElement)("button", { className: "pp-btn pp-btn-sm", onClick: saveResponse }, "\u4FDD\u5B58\u54CD\u5E94") : /* @__PURE__ */ (0, import_react.createElement)("span", { className: "pp-meta" }, "\u53EA\u8BFB\uFF1Astorage.saveResponse \u4E0D\u53EF\u7528")), /* @__PURE__ */ (0, import_react.createElement)(
    JsonEditor,
    {
      value: activeResponse.body,
      rows: 10,
      readOnly: !canSaveResponse,
      onChange: (next) => patchResponse({ body: next })
    }
  ), Array.isArray(activeResponse.headers) && activeResponse.headers.length > 0 ? /* @__PURE__ */ (0, import_react.createElement)("div", { style: { marginTop: "var(--sp-2)" } }, /* @__PURE__ */ (0, import_react.createElement)("h3", { className: "pp-doc-h2" }, "\u54CD\u5E94\u5934"), /* @__PURE__ */ (0, import_react.createElement)("div", { className: "pp-table-wrap" }, /* @__PURE__ */ (0, import_react.createElement)(ParamTable, { rows: activeResponse.headers, readOnly: true, columns: ["key", "value"], emptyText: "\u65E0\u54CD\u5E94\u5934" }))) : null) : null)), /* @__PURE__ */ (0, import_react.createElement)("section", { id: "sec-status", className: "pp-doc-section" }, /* @__PURE__ */ (0, import_react.createElement)("h2", { className: "pp-doc-h2" }, "\u72B6\u6001\u7801"), /* @__PURE__ */ (0, import_react.createElement)("div", { className: "pp-table-wrap" }, /* @__PURE__ */ (0, import_react.createElement)("table", { className: "pp-table" }, /* @__PURE__ */ (0, import_react.createElement)("thead", null, /* @__PURE__ */ (0, import_react.createElement)("tr", null, /* @__PURE__ */ (0, import_react.createElement)("th", { style: { width: "var(--col-lg)" } }, "\u72B6\u6001\u7801"), /* @__PURE__ */ (0, import_react.createElement)("th", { style: { width: "var(--col-2xl)" } }, "\u540D\u79F0"), /* @__PURE__ */ (0, import_react.createElement)("th", null, "\u5185\u5BB9\u7C7B\u578B"))), /* @__PURE__ */ (0, import_react.createElement)("tbody", null, responses.length === 0 ? /* @__PURE__ */ (0, import_react.createElement)("tr", null, /* @__PURE__ */ (0, import_react.createElement)("td", { colSpan: 3, className: "pp-muted" }, "\u5C1A\u672A\u5B9A\u4E49\u54CD\u5E94")) : null, responses.map((r) => /* @__PURE__ */ (0, import_react.createElement)("tr", { key: r.id }, /* @__PURE__ */ (0, import_react.createElement)("td", null, /* @__PURE__ */ (0, import_react.createElement)(StatusPill, { status: r.code, text: String(r.code) })), /* @__PURE__ */ (0, import_react.createElement)("td", null, r.name || "-"), /* @__PURE__ */ (0, import_react.createElement)("td", { className: "pp-muted" }, r.contentType || "application/json"))))))), /* @__PURE__ */ (0, import_react.createElement)("section", { id: "sec-code", className: "pp-doc-section" }, /* @__PURE__ */ (0, import_react.createElement)("h2", { className: "pp-doc-h2" }, "\u4EE3\u7801\u751F\u6210\uFF08cURL\uFF09"), /* @__PURE__ */ (0, import_react.createElement)("pre", { className: "pp-pre pp-pre-scroll" }, buildCurl(ep, baseUrl))));
  const runView = !ep ? null : /* @__PURE__ */ (0, import_react.createElement)("div", { className: "pp-page" }, /* @__PURE__ */ (0, import_react.createElement)("div", { className: "pp-group-title" }, "\u5FEB\u6377\u53D1\u9001"), /* @__PURE__ */ (0, import_react.createElement)("div", { className: "pp-url-row" }, /* @__PURE__ */ (0, import_react.createElement)("span", { className: "pp-method", "data-method": ep.method }, ep.method), /* @__PURE__ */ (0, import_react.createElement)("span", { className: "pp-url-pill", title: baseUrl || "\u672A\u914D\u7F6E baseUrl" }, baseUrl || "\u672A\u914D\u7F6E baseUrl"), /* @__PURE__ */ (0, import_react.createElement)("span", { className: "pp-mono pp-ellipsis", style: { flex: 1 } }, ep.url), /* @__PURE__ */ (0, import_react.createElement)("span", { className: "pp-send-bar" }, /* @__PURE__ */ (0, import_react.createElement)("button", { className: "pp-btn pp-btn-primary", onClick: () => gotoDebug(projectId, ep.id) }, "\u5728\u8C03\u8BD5\u9875\u53D1\u9001"))), /* @__PURE__ */ (0, import_react.createElement)("p", { className: "pp-meta" }, "\u5B8C\u6574 URL\uFF1A", joinUrl(baseUrl, ep.url) || "\uFF08\u672A\u914D\u7F6E\u73AF\u5883 baseUrl\uFF09"), /* @__PURE__ */ (0, import_react.createElement)("div", { className: "pp-group-title" }, "\u8BF7\u6C42\u6982\u8981"), /* @__PURE__ */ (0, import_react.createElement)("table", { className: "pp-table" }, /* @__PURE__ */ (0, import_react.createElement)("tbody", null, /* @__PURE__ */ (0, import_react.createElement)("tr", null, /* @__PURE__ */ (0, import_react.createElement)("td", { className: "pp-meta" }, "\u65B9\u6CD5"), /* @__PURE__ */ (0, import_react.createElement)("td", null, /* @__PURE__ */ (0, import_react.createElement)("span", { className: "pp-method", "data-method": ep.method }, ep.method))), /* @__PURE__ */ (0, import_react.createElement)("tr", null, /* @__PURE__ */ (0, import_react.createElement)("td", { className: "pp-meta" }, "Query \u53C2\u6570"), /* @__PURE__ */ (0, import_react.createElement)("td", null, (ep.params || []).filter((p) => p && p.enabled !== false && p.key).length, " \u4E2A")), /* @__PURE__ */ (0, import_react.createElement)("tr", null, /* @__PURE__ */ (0, import_react.createElement)("td", { className: "pp-meta" }, "Path \u53C2\u6570"), /* @__PURE__ */ (0, import_react.createElement)("td", null, (ep.pathParams || []).filter((p) => p && p.enabled !== false && p.key).length, " \u4E2A")), /* @__PURE__ */ (0, import_react.createElement)("tr", null, /* @__PURE__ */ (0, import_react.createElement)("td", { className: "pp-meta" }, "\u8BF7\u6C42\u5934"), /* @__PURE__ */ (0, import_react.createElement)("td", null, (ep.headers || []).filter((h) => h && h.enabled !== false && h.key).length, " \u4E2A")), /* @__PURE__ */ (0, import_react.createElement)("tr", null, /* @__PURE__ */ (0, import_react.createElement)("td", { className: "pp-meta" }, "\u8BF7\u6C42\u4F53"), /* @__PURE__ */ (0, import_react.createElement)("td", null, ep.body && ep.body.type || "none")))));
  const caseView = !ep ? null : /* @__PURE__ */ (0, import_react.createElement)("div", { className: "pp-page" }, /* @__PURE__ */ (0, import_react.createElement)("div", { className: "pp-group-title" }, "\u5355\u63A5\u53E3\u7528\u4F8B"), caseRows.length === 0 ? /* @__PURE__ */ (0, import_react.createElement)(
    EmptyState,
    {
      text: "\u8BE5\u63A5\u53E3\u6682\u65E0\u7528\u4F8B",
      hint: "\u5728\u300C\u6D4B\u8BD5\u300D\u9875\u4E3A\u8FD9\u4E2A\u63A5\u53E3\u65B0\u5EFA\u7528\u4F8B\uFF08\u65AD\u8A00 + \u63D0\u53D6\u53D8\u91CF\uFF09",
      action: { label: "\u53BB\u6D4B\u8BD5\u9875", href: "#/test" }
    }
  ) : /* @__PURE__ */ (0, import_react.createElement)("div", { className: "pp-table-wrap" }, /* @__PURE__ */ (0, import_react.createElement)("table", { className: "pp-table" }, /* @__PURE__ */ (0, import_react.createElement)("thead", null, /* @__PURE__ */ (0, import_react.createElement)("tr", null, /* @__PURE__ */ (0, import_react.createElement)("th", null, "\u540D\u79F0"), /* @__PURE__ */ (0, import_react.createElement)("th", { style: { width: "var(--col-lg)" } }, "\u65AD\u8A00\u6570"), /* @__PURE__ */ (0, import_react.createElement)("th", { style: { width: "var(--col-lg)" } }, "\u6700\u8FD1\u7ED3\u679C"))), /* @__PURE__ */ (0, import_react.createElement)("tbody", null, caseRows.map((c) => /* @__PURE__ */ (0, import_react.createElement)("tr", { key: c.id }, /* @__PURE__ */ (0, import_react.createElement)("td", null, c.name || c.id), /* @__PURE__ */ (0, import_react.createElement)("td", null, Array.isArray(c.assertions) ? c.assertions.length : 0), /* @__PURE__ */ (0, import_react.createElement)("td", null, c.lastResult && c.lastResult.passed ? "\u901A\u8FC7" : "\u672A\u8FD0\u884C")))))));
  const mockCfg = ep && ep.mock || { enabled: false, delayMs: 0, rules: [] };
  const mockView = !ep ? null : /* @__PURE__ */ (0, import_react.createElement)("div", { className: "pp-page" }, /* @__PURE__ */ (0, import_react.createElement)("div", { className: "pp-group-title" }, "Mock \u914D\u7F6E"), /* @__PURE__ */ (0, import_react.createElement)("div", { className: "pp-form-grid" }, /* @__PURE__ */ (0, import_react.createElement)("span", { className: "pp-form-label" }, "\u542F\u7528"), /* @__PURE__ */ (0, import_react.createElement)("span", { className: "pp-meta" }, mockCfg.enabled ? "\u5DF2\u542F\u7528" : "\u672A\u542F\u7528"), /* @__PURE__ */ (0, import_react.createElement)("span", { className: "pp-form-label" }, "\u5EF6\u8FDF"), /* @__PURE__ */ (0, import_react.createElement)("span", { className: "pp-meta" }, Number(mockCfg.delayMs) || 0, " ms"), /* @__PURE__ */ (0, import_react.createElement)("span", { className: "pp-form-label" }, "\u89C4\u5219\u6570"), /* @__PURE__ */ (0, import_react.createElement)("span", { className: "pp-meta" }, Array.isArray(mockCfg.rules) ? mockCfg.rules.length : 0, " \u6761")), /* @__PURE__ */ (0, import_react.createElement)("div", { className: "pp-toolbar-inline", style: { marginTop: "var(--sp-3)" } }, /* @__PURE__ */ (0, import_react.createElement)("a", { className: "pp-btn pp-btn-sm", href: "#/mock" }, "\u5728 Mock \u9875\u7F16\u8F91\u89C4\u5219")));
  const settingsView = editDraft ? /* @__PURE__ */ (0, import_react.createElement)("div", { className: "pp-page" }, /* @__PURE__ */ (0, import_react.createElement)("div", { className: "pp-group-title" }, "\u63A5\u53E3\u8BBE\u7F6E"), /* @__PURE__ */ (0, import_react.createElement)("div", { className: "pp-form-grid" }, /* @__PURE__ */ (0, import_react.createElement)("label", { className: "pp-form-label" }, "\u540D\u79F0"), /* @__PURE__ */ (0, import_react.createElement)(
    "input",
    {
      className: "pp-input",
      placeholder: "\u63A5\u53E3\u540D\u79F0",
      value: editDraft.name,
      onChange: (e) => setEditDraft({ ...editDraft, name: e.target.value })
    }
  ), /* @__PURE__ */ (0, import_react.createElement)("label", { className: "pp-form-label" }, "\u65B9\u6CD5"), /* @__PURE__ */ (0, import_react.createElement)(
    "select",
    {
      className: "pp-select",
      value: editDraft.method,
      onChange: (e) => setEditDraft({ ...editDraft, method: e.target.value })
    },
    METHODS.map((m) => /* @__PURE__ */ (0, import_react.createElement)("option", { key: m, value: m }, m))
  ), /* @__PURE__ */ (0, import_react.createElement)("label", { className: "pp-form-label" }, "\u8DEF\u5F84"), /* @__PURE__ */ (0, import_react.createElement)(
    "input",
    {
      className: "pp-input pp-input-mono",
      placeholder: "/api/v1/orders",
      value: editDraft.url,
      onChange: (e) => setEditDraft({ ...editDraft, url: e.target.value })
    }
  ), /* @__PURE__ */ (0, import_react.createElement)("label", { className: "pp-form-label" }, "\u76EE\u5F55"), /* @__PURE__ */ (0, import_react.createElement)(
    "select",
    {
      className: "pp-select",
      value: editDraft.folderId,
      onChange: (e) => setEditDraft({ ...editDraft, folderId: e.target.value })
    },
    /* @__PURE__ */ (0, import_react.createElement)("option", { value: "" }, "\uFF08\u4E0D\u5F52\u7C7B\uFF09"),
    folders.map((f) => /* @__PURE__ */ (0, import_react.createElement)("option", { key: f.id, value: f.id }, f.name || f.id))
  ), /* @__PURE__ */ (0, import_react.createElement)("label", { className: "pp-form-label" }, "\u72B6\u6001"), /* @__PURE__ */ (0, import_react.createElement)(
    "select",
    {
      className: "pp-select",
      value: editDraft.status,
      onChange: (e) => setEditDraft({ ...editDraft, status: e.target.value })
    },
    STATUS_OPTIONS.map((s) => /* @__PURE__ */ (0, import_react.createElement)("option", { key: s, value: s }, STATUS_LABEL[s] || s))
  ), /* @__PURE__ */ (0, import_react.createElement)("label", { className: "pp-form-label" }, "\u63CF\u8FF0"), /* @__PURE__ */ (0, import_react.createElement)(
    "textarea",
    {
      className: "pp-textarea pp-input-mono",
      rows: 5,
      placeholder: "\u652F\u6301 Markdown",
      value: editDraft.description,
      onChange: (e) => setEditDraft({ ...editDraft, description: e.target.value })
    }
  )), /* @__PURE__ */ (0, import_react.createElement)("div", { className: "pp-toolbar-inline", style: { marginTop: "var(--sp-3)" } }, /* @__PURE__ */ (0, import_react.createElement)("button", { className: "pp-btn pp-btn-primary", onClick: saveSettings, disabled: saving }, "\u4FDD\u5B58\u8BBE\u7F6E"), /* @__PURE__ */ (0, import_react.createElement)("button", { className: "pp-btn pp-btn-danger", onClick: requestDelete }, pendingDelete === epId ? "\u786E\u8BA4\u5220\u9664" : "\u5220\u9664\u63A5\u53E3"), /* @__PURE__ */ (0, import_react.createElement)("span", { className: "pp-meta" }, canSave ? "\u4FDD\u5B58\u8D70 storage.saveEndpoint" : "\u53EA\u8BFB\uFF1Astorage.saveEndpoint \u4E0D\u53EF\u7528"))) : null;
  const bodyView = !ep ? /* @__PURE__ */ (0, import_react.createElement)("div", { className: "pp-page" }, /* @__PURE__ */ (0, import_react.createElement)(
    EmptyState,
    {
      icon: "file",
      text: project ? "\u8FD8\u6CA1\u6709\u63A5\u53E3\u6587\u6863" : "\u5C1A\u672A\u9009\u62E9\u9879\u76EE",
      hint: project ? "\u70B9\u5DE6\u4FA7\u300C\u65B0\u5EFA\u63A5\u53E3\u300D\u521B\u5EFA\u7B2C\u4E00\u4E2A\u63A5\u53E3" : "\u5728\u5DE6\u4FA7\u9879\u76EE\u4E0B\u62C9\u91CC\u9009\u62E9\u4E00\u4E2A\u9879\u76EE\uFF0C\u6216\u53BB\u603B\u89C8\u9875\u65B0\u5EFA\u9879\u76EE",
      action: project ? void 0 : { label: "\u53BB\u603B\u89C8\u9875", href: "#/overview" }
    }
  )) : view === "run" ? runView : view === "case" ? caseView : view === "mock" ? mockView : view === "settings" ? settingsView : docView;
  return /* @__PURE__ */ (0, import_react.createElement)("div", { className: "pp-scope pp-page-flush", "data-page": "doc", ref: rootRef }, /* @__PURE__ */ (0, import_react.createElement)("div", { className: "pp-split" }, sidePanel, /* @__PURE__ */ (0, import_react.createElement)("div", { className: "pp-doc-main" }, docHead, ep ? viewTabs : null, ep && view === "doc" ? anchorBar : null, isMock ? /* @__PURE__ */ (0, import_react.createElement)("p", { className: "pp-note pp-note-warn", style: { margin: "var(--sp-2) var(--sp-3)" } }, "\u793A\u4F8B\u6570\u636E \u2014 window.__postapiApi \u672A\u6CE8\u5165\u6216\u8BFB\u53D6\u5931\u8D25\uFF0C\u4EE5\u4E0B\u4E3A\u6587\u4EF6\u5185 mock") : null, error ? /* @__PURE__ */ (0, import_react.createElement)("p", { className: "pp-note pp-note-bad", style: { margin: "var(--sp-2) var(--sp-3)" } }, error) : null, notice ? /* @__PURE__ */ (0, import_react.createElement)("p", { className: "pp-note", style: { margin: "var(--sp-2) var(--sp-3)" } }, notice) : null, bodyView)), ctxMenu ? /* @__PURE__ */ (0, import_react.createElement)(
    ContextMenu,
    {
      x: ctxMenu.x,
      y: ctxMenu.y,
      items: ctxItems,
      onClose: () => setCtxMenu(null)
    }
  ) : null);
}

// src/client/pages/debug.jsx
var import_react13 = require("react");

// src/client/pages/components/headerPresets.js
var COMMON_HEADERS = [
  { key: "Accept", value: "application/json", description: "\u671F\u671B\u7684\u54CD\u5E94\u5185\u5BB9\u7C7B\u578B" },
  { key: "Accept-Charset", value: "utf-8", description: "\u53EF\u63A5\u53D7\u7684\u5B57\u7B26\u96C6" },
  { key: "Accept-Encoding", value: "gzip, deflate, br", description: "\u53EF\u63A5\u53D7\u7684\u538B\u7F29\u7F16\u7801" },
  { key: "Accept-Language", value: "zh-CN,zh;q=0.9", description: "\u671F\u671B\u7684\u54CD\u5E94\u8BED\u8A00" },
  { key: "Authorization", value: "Bearer {{token}}", description: "\u8BA4\u8BC1\u51ED\u8BC1" },
  { key: "Cache-Control", value: "no-cache", description: "\u7F13\u5B58\u63A7\u5236" },
  { key: "Content-Type", value: "application/json", description: "\u8BF7\u6C42\u4F53\u7684\u5A92\u4F53\u7C7B\u578B" },
  { key: "Cookie", value: "", description: "Cookie \u5B57\u7B26\u4E32" },
  { key: "If-None-Match", value: "", description: "\u6761\u4EF6\u8BF7\u6C42\uFF08ETag\uFF09" },
  { key: "Origin", value: "", description: "\u8BF7\u6C42\u6765\u6E90\u57DF" },
  { key: "Referer", value: "", description: "\u6765\u6E90\u9875\u9762\u5730\u5740" },
  { key: "User-Agent", value: "PostAPI/0.1.0", description: "\u5BA2\u6237\u7AEF\u6807\u8BC6" },
  { key: "X-Api-Key", value: "{{apiKey}}", description: "API Key \u8BA4\u8BC1" },
  { key: "X-Request-Id", value: "{{$uuid}}", description: "\u8BF7\u6C42\u8FFD\u8E2A ID" },
  { key: "X-Forwarded-For", value: "", description: "\u4EE3\u7406\u94FE\u5BA2\u6237\u7AEF IP" }
];
var SUGGEST_LIMIT = 8;
function norm(value) {
  return String(value == null ? "" : value).trim().toLowerCase();
}
function copy(item) {
  return { ...item };
}
function filterHeaders(query) {
  const q = norm(query);
  if (!q) return COMMON_HEADERS.slice(0, SUGGEST_LIMIT).map(copy);
  const prefix = [];
  const contains = [];
  for (const item of COMMON_HEADERS) {
    const key = norm(item.key);
    const at = key.indexOf(q);
    if (at === 0) prefix.push(item);
    else if (at > 0) contains.push(item);
  }
  return prefix.concat(contains).slice(0, SUGGEST_LIMIT).map(copy);
}

// src/client/pages/components/BodyEditor.jsx
var BODY_TYPES2 = [
  { id: "none", label: "none" },
  { id: "form", label: "form-data" },
  { id: "urlencoded", label: "x-www-form-urlencoded" },
  { id: "json", label: "json" },
  { id: "xml", label: "xml" },
  { id: "raw", label: "raw" },
  { id: "graphql", label: "GraphQL" }
];
var BODY_FIELD_COLUMNS = ["enabled", "key", "value", "type", "description"];
var TABLE_TYPES = ["form", "urlencoded"];
var PLACEHOLDER = {
  json: '{\n  "key": "value"\n}',
  xml: "<root>\n  <item>value</item>\n</root>",
  raw: "\u539F\u59CB\u6587\u672C",
  graphql: "query {\n  field\n}"
};
function normalize(value) {
  const src = value && typeof value === "object" ? value : {};
  const type = BODY_TYPES2.some((t) => t.id === src.type) ? src.type : "none";
  return {
    type,
    content: src.content == null ? "" : String(src.content),
    fields: Array.isArray(src.fields) ? src.fields : []
  };
}
function BodyEditor({ value, onChange }) {
  const body = normalize(value);
  const emit = (patch) => {
    if (typeof onChange === "function") onChange({ ...body, ...patch });
  };
  const isTable = TABLE_TYPES.indexOf(body.type) >= 0;
  return /* @__PURE__ */ (0, import_react.createElement)("div", null, /* @__PURE__ */ (0, import_react.createElement)("div", { className: "pp-body-head" }, /* @__PURE__ */ (0, import_react.createElement)("label", { className: "pp-form-label" }, "\u7C7B\u578B"), /* @__PURE__ */ (0, import_react.createElement)(
    "select",
    {
      className: "pp-select",
      value: body.type,
      onChange: (e) => emit({ type: e.target.value })
    },
    BODY_TYPES2.map((t) => /* @__PURE__ */ (0, import_react.createElement)("option", { key: t.id, value: t.id }, t.label))
  )), /* @__PURE__ */ (0, import_react.createElement)("div", { className: "pp-body-content" }, body.type === "none" ? /* @__PURE__ */ (0, import_react.createElement)("div", { className: "pp-request-none" }, /* @__PURE__ */ (0, import_react.createElement)("p", null, "\u8BE5\u8BF7\u6C42\u6CA1\u6709 Body"), /* @__PURE__ */ (0, import_react.createElement)("p", { className: "pp-meta" }, "\u65E0\u8BF7\u6C42\u4F53\uFF1ABody \u7C7B\u578B\u9009 none \u65F6\u4E0D\u53D1\u9001\u8BF7\u6C42\u4F53")) : isTable ? /* @__PURE__ */ (0, import_react.createElement)("div", { className: "pp-table-wrap" }, /* @__PURE__ */ (0, import_react.createElement)(
    ParamTable,
    {
      rows: body.fields,
      columns: BODY_FIELD_COLUMNS,
      onChange: (rows) => emit({ fields: rows }),
      emptyText: "\u65E0\u8868\u5355\u5B57\u6BB5",
      addLabel: "+ \u6DFB\u52A0\u5B57\u6BB5"
    }
  )) : /* @__PURE__ */ (0, import_react.createElement)(
    JsonEditor,
    {
      value: body.content,
      rows: 10,
      placeholder: PLACEHOLDER[body.type] || "",
      onChange: (next) => emit({ content: next })
    }
  )));
}

// src/client/pages/components/AssertTable.jsx
var ASSERT_SOURCES = ["status", "body", "header", "time"];
var ASSERT_OPS = ["eq", "neq", "gt", "lt", "contains", "notContains", "exists", "notExists", "regex"];
var ASSERT_COLUMNS = [
  { field: "source", title: "\u6765\u6E90", width: 88 },
  { field: "path", title: "\u8DEF\u5F84", mono: true, width: "20%" },
  { field: "op", title: "\u64CD\u4F5C\u7B26", width: 96 },
  { field: "value", title: "\u671F\u671B\u503C", mono: true },
  { field: "message", title: "\u8BF4\u660E" }
];
function blankAssertRow() {
  return { source: "status", path: "", op: "eq", value: "", message: "" };
}
function cellInputClass(mono) {
  return "pp-cell-input pp-input-sm" + (mono ? " pp-input-mono" : "");
}
function renderCell2(row, column, index, patch) {
  const value = row ? row[column.field] : void 0;
  const text = value == null ? "" : String(value);
  if (column.field === "source") {
    return /* @__PURE__ */ (0, import_react.createElement)(
      "select",
      {
        className: "pp-cell-input pp-input-sm",
        value: text || ASSERT_SOURCES[0],
        onChange: (e) => patch(index, column.field, e.target.value)
      },
      ASSERT_SOURCES.map((s) => /* @__PURE__ */ (0, import_react.createElement)("option", { key: s, value: s }, s))
    );
  }
  if (column.field === "op") {
    return /* @__PURE__ */ (0, import_react.createElement)(
      "select",
      {
        className: "pp-cell-input pp-input-sm",
        value: text || ASSERT_OPS[0],
        onChange: (e) => patch(index, column.field, e.target.value)
      },
      ASSERT_OPS.map((o) => /* @__PURE__ */ (0, import_react.createElement)("option", { key: o, value: o }, o))
    );
  }
  return /* @__PURE__ */ (0, import_react.createElement)(
    "input",
    {
      className: cellInputClass(column.mono),
      value: text,
      onChange: (e) => patch(index, column.field, e.target.value)
    }
  );
}
function AssertTable({ rows, onChange }) {
  const list = Array.isArray(rows) ? rows : [];
  const emit = (next) => {
    if (typeof onChange === "function") onChange(next);
  };
  const patch = (index, field, value) => {
    const next = list.slice();
    next[index] = { ...next[index], [field]: value };
    emit(next);
  };
  const remove = (index) => {
    const next = list.slice();
    next.splice(index, 1);
    emit(next);
  };
  const add = () => emit(list.concat([blankAssertRow()]));
  const colSpan = ASSERT_COLUMNS.length + 1;
  return /* @__PURE__ */ (0, import_react.createElement)("table", { className: "pp-table pp-table-wide" }, /* @__PURE__ */ (0, import_react.createElement)("thead", null, /* @__PURE__ */ (0, import_react.createElement)("tr", null, ASSERT_COLUMNS.map((column) => /* @__PURE__ */ (0, import_react.createElement)(
    "th",
    {
      key: column.field,
      "data-col": column.field,
      style: column.width ? { width: column.width } : void 0
    },
    column.title
  )), /* @__PURE__ */ (0, import_react.createElement)("th", { "data-col": "op-cell", style: { width: "52px" } }, "\u64CD\u4F5C"))), /* @__PURE__ */ (0, import_react.createElement)("tbody", null, list.length === 0 ? /* @__PURE__ */ (0, import_react.createElement)("tr", null, /* @__PURE__ */ (0, import_react.createElement)("td", { colSpan }, /* @__PURE__ */ (0, import_react.createElement)("div", { className: "pp-meta" }, "\u6682\u65E0\u65AD\u8A00"))) : list.map((row, index) => /* @__PURE__ */ (0, import_react.createElement)("tr", { key: index }, ASSERT_COLUMNS.map((column) => /* @__PURE__ */ (0, import_react.createElement)("td", { key: column.field, "data-col": column.field }, renderCell2(row, column, index, patch))), /* @__PURE__ */ (0, import_react.createElement)("td", { "data-col": "op-cell" }, /* @__PURE__ */ (0, import_react.createElement)("button", { className: "pp-btn pp-btn-sm pp-btn-ghost pp-btn-danger", onClick: () => remove(index) }, "\u5220\u9664")))), /* @__PURE__ */ (0, import_react.createElement)("tr", null, /* @__PURE__ */ (0, import_react.createElement)("td", { colSpan }, /* @__PURE__ */ (0, import_react.createElement)("button", { className: "pp-btn pp-btn-sm pp-btn-ghost pp-table-add", onClick: add }, "+ \u6DFB\u52A0\u65AD\u8A00")))));
}

// src/client/pages/components/ScriptPanel.jsx
var EXTRACT_COLUMNS = [
  { field: "name", title: "\u53D8\u91CF\u540D", width: "var(--col-lg)", mono: true },
  { field: "path", title: "\u63D0\u53D6\u8DEF\u5F84", width: "auto", mono: true }
];
function blankExtractRow() {
  return { name: "", path: "" };
}
function normalize2(value) {
  const v = value || {};
  const out = {
    preScript: v.preScript == null ? "" : String(v.preScript),
    postScript: v.postScript == null ? "" : String(v.postScript),
    assertions: Array.isArray(v.assertions) ? v.assertions : [],
    waitMs: Number.isFinite(v.waitMs) ? v.waitMs : 0
  };
  if (Object.prototype.hasOwnProperty.call(v, "extractors")) {
    out.extractors = Array.isArray(v.extractors) ? v.extractors : [];
  }
  return out;
}
function ExtractTable({ rows, onChange }) {
  const list = Array.isArray(rows) ? rows : [];
  const emit = (next) => {
    if (typeof onChange === "function") onChange(next);
  };
  const patch = (index, field, value) => {
    const next = list.slice();
    next[index] = { ...next[index], [field]: value };
    emit(next);
  };
  const remove = (index) => {
    const next = list.slice();
    next.splice(index, 1);
    emit(next);
  };
  const colSpan = EXTRACT_COLUMNS.length + 1;
  const table = /* @__PURE__ */ (0, import_react.createElement)("table", { className: "pp-table", "data-extract-table": true, style: { minWidth: "calc(var(--col-lg) * 3)" } }, /* @__PURE__ */ (0, import_react.createElement)("thead", null, /* @__PURE__ */ (0, import_react.createElement)("tr", null, EXTRACT_COLUMNS.map((column) => /* @__PURE__ */ (0, import_react.createElement)(
    "th",
    {
      key: column.field,
      "data-col": column.field,
      style: column.width === "auto" ? void 0 : { width: column.width }
    },
    column.title
  )), /* @__PURE__ */ (0, import_react.createElement)("th", { "data-col": "op-cell", style: { width: "var(--col-xs)" } }, "\u64CD\u4F5C"))), /* @__PURE__ */ (0, import_react.createElement)("tbody", null, list.length === 0 ? /* @__PURE__ */ (0, import_react.createElement)("tr", null, /* @__PURE__ */ (0, import_react.createElement)("td", { colSpan }, /* @__PURE__ */ (0, import_react.createElement)("div", { className: "pp-meta" }, "\u6682\u65E0\u63D0\u53D6\u53D8\u91CF"))) : list.map((row, index) => /* @__PURE__ */ (0, import_react.createElement)("tr", { key: index }, EXTRACT_COLUMNS.map((column) => /* @__PURE__ */ (0, import_react.createElement)("td", { key: column.field, "data-col": column.field }, /* @__PURE__ */ (0, import_react.createElement)(
    "input",
    {
      className: "pp-cell-input pp-input-sm" + (column.mono ? " pp-input-mono" : ""),
      value: row && row[column.field] != null ? String(row[column.field]) : "",
      onChange: (e) => patch(index, column.field, e.target.value)
    }
  ))), /* @__PURE__ */ (0, import_react.createElement)("td", { "data-col": "op-cell" }, /* @__PURE__ */ (0, import_react.createElement)("button", { className: "pp-btn pp-btn-sm pp-btn-ghost pp-btn-danger", onClick: () => remove(index) }, "\u5220\u9664")))), /* @__PURE__ */ (0, import_react.createElement)("tr", null, /* @__PURE__ */ (0, import_react.createElement)("td", { colSpan }, /* @__PURE__ */ (0, import_react.createElement)("button", { className: "pp-btn pp-btn-sm pp-btn-ghost pp-table-add", onClick: () => emit(list.concat([blankExtractRow()])) }, "+ \u6DFB\u52A0\u63D0\u53D6\u53D8\u91CF")))));
  return list.length === 0 ? table : /* @__PURE__ */ (0, import_react.createElement)("div", { className: "pp-table-wrap" }, table);
}
function parseWait(text) {
  const digits = String(text == null ? "" : text).replace(/[^0-9]/g, "");
  return digits === "" ? 0 : Number(digits);
}
function ScriptPanel({ value, onChange, showExtractors = true, showPre = true, showPost = true }) {
  const current = normalize2(value);
  const emit = (next) => {
    if (typeof onChange === "function") onChange({ ...current, ...next });
  };
  const blocks = [];
  if (showPre) {
    blocks.push({
      key: "pre",
      node: /* @__PURE__ */ (0, import_react.createElement)("div", { className: "pp-script-block" }, /* @__PURE__ */ (0, import_react.createElement)("div", { className: "pp-group-head" }, /* @__PURE__ */ (0, import_react.createElement)("span", { className: "pp-group-title" }, "\u524D\u7F6E\u811A\u672C")), /* @__PURE__ */ (0, import_react.createElement)(
        "textarea",
        {
          className: "pp-textarea pp-input-mono",
          rows: 6,
          placeholder: "// \u8BF7\u6C42\u53D1\u9001\u524D\u6267\u884C",
          value: current.preScript,
          onChange: (e) => emit({ preScript: e.target.value })
        }
      ), /* @__PURE__ */ (0, import_react.createElement)("p", { className: "pp-meta" }, "\u53EF\u7528 pm.request / pm.environment.set / console.log"))
    });
  }
  if (showPost) {
    blocks.push({
      key: "post",
      node: /* @__PURE__ */ (0, import_react.createElement)("div", { className: "pp-script-block" }, /* @__PURE__ */ (0, import_react.createElement)("div", { className: "pp-group-head" }, /* @__PURE__ */ (0, import_react.createElement)("span", { className: "pp-group-title" }, "\u540E\u7F6E\u811A\u672C")), /* @__PURE__ */ (0, import_react.createElement)(
        "textarea",
        {
          className: "pp-textarea pp-input-mono",
          rows: 6,
          placeholder: "// \u54CD\u5E94\u8FD4\u56DE\u540E\u6267\u884C",
          value: current.postScript,
          onChange: (e) => emit({ postScript: e.target.value })
        }
      ), /* @__PURE__ */ (0, import_react.createElement)("p", { className: "pp-meta" }, "\u53EF\u7528 pm.response / pm.test / pm.globals.set"))
    });
  }
  blocks.push({
    key: "assert",
    node: /* @__PURE__ */ (0, import_react.createElement)("div", { className: "pp-script-block" }, /* @__PURE__ */ (0, import_react.createElement)("div", { className: "pp-group-head" }, /* @__PURE__ */ (0, import_react.createElement)("span", { className: "pp-group-title" }, "\u65AD\u8A00")), /* @__PURE__ */ (0, import_react.createElement)("div", { className: "pp-table-wrap" }, /* @__PURE__ */ (0, import_react.createElement)(AssertTable, { rows: current.assertions, onChange: (rows) => emit({ assertions: rows }) })))
  });
  if (showExtractors) {
    blocks.push({
      key: "extract",
      node: /* @__PURE__ */ (0, import_react.createElement)("div", { className: "pp-script-block" }, /* @__PURE__ */ (0, import_react.createElement)("div", { className: "pp-group-head" }, /* @__PURE__ */ (0, import_react.createElement)("span", { className: "pp-group-title" }, "\u63D0\u53D6\u53D8\u91CF")), /* @__PURE__ */ (0, import_react.createElement)(ExtractTable, { rows: current.extractors, onChange: (rows) => emit({ extractors: rows }) }))
    });
  }
  blocks.push({
    key: "wait",
    node: /* @__PURE__ */ (0, import_react.createElement)("div", { className: "pp-script-block" }, /* @__PURE__ */ (0, import_react.createElement)("div", { className: "pp-group-head" }, /* @__PURE__ */ (0, import_react.createElement)("span", { className: "pp-group-title" }, "\u7B49\u5F85\u65F6\u95F4")), /* @__PURE__ */ (0, import_react.createElement)("div", { className: "pp-form-row" }, /* @__PURE__ */ (0, import_react.createElement)("label", { className: "pp-form-label", htmlFor: "pp-wait-ms" }, "\u7B49\u5F85"), /* @__PURE__ */ (0, import_react.createElement)(
      "input",
      {
        id: "pp-wait-ms",
        className: "pp-input",
        type: "number",
        min: "0",
        step: "100",
        value: String(current.waitMs),
        onChange: (e) => emit({ waitMs: parseWait(e.target.value) })
      }
    ), /* @__PURE__ */ (0, import_react.createElement)("span", { className: "pp-meta" }, "ms \xB7 \u53D1\u9001\u524D\u7B49\u5F85")))
  });
  return /* @__PURE__ */ (0, import_react.createElement)("div", null, blocks.map((block, index) => /* @__PURE__ */ (0, import_react.createElement)("div", { key: block.key }, index > 0 ? /* @__PURE__ */ (0, import_react.createElement)("div", { className: "pp-dashline" }) : null, block.node)));
}

// src/client/pages/components/ResponsePanel.jsx
var import_react12 = require("react");
var RESPONSE_TABS = [
  { id: "body", label: "Body" },
  { id: "headers", label: "Headers" },
  { id: "cookies", label: "Cookies" },
  { id: "request", label: "\u5B9E\u9645\u8BF7\u6C42" },
  { id: "tests", label: "\u6D4B\u8BD5\u7ED3\u679C" },
  { id: "logs", label: "\u63A7\u5236\u53F0" }
];
var COUNTED_TABS = ["headers", "tests"];
function tabTitle(tab, counts) {
  const n = counts ? counts[tab.id] : void 0;
  const counted = COUNTED_TABS.indexOf(tab.id) > -1 && typeof n === "number";
  return counted ? tab.label + " (" + n + ")" : tab.label;
}
function textOf(v) {
  if (v == null) return "";
  if (Array.isArray(v)) return v.map(textOf).filter((s) => s !== "").join("\n");
  if (typeof v === "object") {
    try {
      return JSON.stringify(v);
    } catch {
      return String(v);
    }
  }
  return String(v);
}
function bodyText(body) {
  return body == null ? "" : textOf(body);
}
function prettyBody(body) {
  const text = bodyText(body);
  if (!text) return "";
  try {
    return JSON.stringify(JSON.parse(text), null, 2);
  } catch {
    return text;
  }
}
function headersToRows(headers) {
  if (!headers || typeof headers !== "object") return [];
  const keys = Array.isArray(headers) ? headers.map((_, i) => String(i)) : Object.keys(headers);
  return keys.map((key) => ({ key, value: textOf(headers[key]) }));
}
function parseSetCookies(headers) {
  const raw = [];
  if (headers && typeof headers === "object") {
    for (const key of Object.keys(headers)) {
      if (key.toLowerCase() !== "set-cookie") continue;
      const value = headers[key];
      if (Array.isArray(value)) raw.push(...value.map(textOf));
      else if (value != null) raw.push(textOf(value));
    }
  }
  const rows = [];
  for (const item of raw) {
    for (const line of String(item).split("\n")) {
      const seg = line.trim();
      if (!seg) continue;
      const pieces = seg.split(";").map((s) => s.trim()).filter((s) => s !== "");
      const head = pieces.shift() || "";
      const eq = head.indexOf("=");
      rows.push({
        name: eq >= 0 ? head.slice(0, eq).trim() : head,
        value: eq >= 0 ? head.slice(eq + 1).trim() : "",
        attrs: pieces.join("; ")
      });
    }
  }
  return rows;
}
function logsText(logs) {
  if (Array.isArray(logs)) return logs.map(textOf).filter((s) => s !== "").join("\n");
  return logs == null ? "" : textOf(logs);
}
function errText3(err) {
  if (err == null) return "";
  if (typeof err === "object" && err.message) return String(err.message);
  return String(err);
}
function shellQuote(text) {
  return String(text == null ? "" : text).replace(/'/g, "'\\''");
}
function buildCurl2(request) {
  if (!request || typeof request !== "object") return "";
  const url = request.url == null ? "" : String(request.url);
  if (!url) return "";
  const method = String(request.method || "GET").toUpperCase();
  const lines = ["curl -X " + method + " '" + shellQuote(url) + "'"];
  const headers = request.headers;
  if (headers && typeof headers === "object" && !Array.isArray(headers)) {
    for (const key of Object.keys(headers)) {
      const value = textOf(headers[key]);
      if (!value) continue;
      for (const one of value.split("\n")) {
        if (!one) continue;
        lines.push("  -H '" + shellQuote(key + ": " + one) + "'");
      }
    }
  }
  const body = bodyText(request.body);
  if (body) lines.push("  --data-raw '" + shellQuote(body) + "'");
  return lines.join(" \\\n");
}
var COOKIE_COLS = [
  { title: "\u540D\u79F0", width: "180px" },
  { title: "\u503C", width: "" },
  { title: "\u5C5E\u6027", width: "" }
];
function ResponsePanel({ resp, sending = false, onCancel }) {
  const [tab, setTab] = (0, import_react12.useState)("body");
  const [bodyView, setBodyView] = (0, import_react12.useState)("pretty");
  const [copyError, setCopyError] = (0, import_react12.useState)("");
  const [openTest, setOpenTest] = (0, import_react12.useState)(null);
  const writeClipboard = (text, failNote) => {
    const clip = typeof navigator === "undefined" || !navigator ? null : navigator.clipboard;
    if (!clip || typeof clip.writeText !== "function") {
      setCopyError("\u590D\u5236\u5931\u8D25\uFF1A\u5F53\u524D\u73AF\u5883\u4E0D\u652F\u6301\u526A\u8D34\u677F");
      return;
    }
    try {
      const result = clip.writeText(text);
      if (result && typeof result.then === "function") {
        result.then(() => setCopyError("")).catch((err) => setCopyError(failNote + "\uFF1A" + errText3(err)));
      } else {
        setCopyError("");
      }
    } catch (err) {
      setCopyError(failNote + "\uFF1A" + errText3(err));
    }
  };
  const copyBody = () => writeClipboard(bodyText(resp ? resp.body : ""), "\u590D\u5236\u5931\u8D25");
  const copyCurl = () => {
    const cmd = buildCurl2(resp ? resp.request : null);
    if (!cmd) {
      setCopyError("\u590D\u5236\u5931\u8D25\uFF1A\u65E0\u8BF7\u6C42\u5FEB\u7167\uFF0C\u65E0\u6CD5\u751F\u6210 cURL");
      return;
    }
    writeClipboard(cmd, "\u590D\u5236\u5931\u8D25");
  };
  const sendingBar = sending ? /* @__PURE__ */ (0, import_react.createElement)("div", { className: "pp-resp-bar" }, /* @__PURE__ */ (0, import_react.createElement)("span", { className: "pp-pill pp-pill-accent" }, "\u53D1\u9001\u4E2D\u2026"), /* @__PURE__ */ (0, import_react.createElement)("button", { className: "pp-btn pp-btn-sm", onClick: () => {
    if (typeof onCancel === "function") onCancel();
  } }, "\u53D6\u6D88")) : null;
  if (!resp) {
    return /* @__PURE__ */ (0, import_react.createElement)("div", { "data-response-panel": "" }, /* @__PURE__ */ (0, import_react.createElement)("div", { className: "pp-resp-head" }, /* @__PURE__ */ (0, import_react.createElement)("span", { className: "pp-resp-title" }, "\u8FD4\u56DE\u54CD\u5E94"), /* @__PURE__ */ (0, import_react.createElement)("div", { className: "pp-toolbar-inline" }, /* @__PURE__ */ (0, import_react.createElement)("span", { className: "pp-meta" }, "\u6821\u9A8C\u54CD\u5E94"), /* @__PURE__ */ (0, import_react.createElement)("span", { className: "pp-pill" }, "\u2014"))), sendingBar, sending ? null : /* @__PURE__ */ (0, import_react.createElement)(EmptyState, { text: "\u5C1A\u672A\u53D1\u9001\u8BF7\u6C42", hint: "\u586B\u5199 URL \u540E\u70B9\u300C\u53D1\u9001\u300D", icon: null }));
  }
  const headerRows = headersToRows(resp.headers);
  const cookieRows = parseSetCookies(resp.headers);
  const testItems = Array.isArray(resp.tests) ? resp.tests : [];
  const logText = logsText(resp.logs);
  const req = resp.request && typeof resp.request === "object" ? resp.request : null;
  const counts = { headers: headerRows.length, tests: testItems.length };
  const errorMsg = resp.error ? errText3(resp.error) : "";
  const statusBar = /* @__PURE__ */ (0, import_react.createElement)("div", { className: "pp-resp-bar" }, /* @__PURE__ */ (0, import_react.createElement)(StatusPill, { status: resp.status, text: resp.statusText || "" }), /* @__PURE__ */ (0, import_react.createElement)("span", { className: "pp-meta" }, resp.timeMs == null ? "-" : resp.timeMs, " ms"), /* @__PURE__ */ (0, import_react.createElement)("span", { className: "pp-meta" }, resp.bodySize == null ? "-" : resp.bodySize, " B"), resp.truncated ? /* @__PURE__ */ (0, import_react.createElement)("span", { className: "pp-pill pp-pill-warn" }, "\u5DF2\u622A\u65AD") : null, /* @__PURE__ */ (0, import_react.createElement)("div", { className: "pp-toolbar-inline" }, /* @__PURE__ */ (0, import_react.createElement)("button", { className: "pp-btn pp-btn-sm", onClick: copyBody }, "\u590D\u5236"), /* @__PURE__ */ (0, import_react.createElement)("button", { className: "pp-btn pp-btn-sm", onClick: copyCurl }, "\u590D\u5236\u4E3A cURL")));
  let tabBody = null;
  if (tab === "body") {
    tabBody = /* @__PURE__ */ (0, import_react.createElement)("div", null, /* @__PURE__ */ (0, import_react.createElement)("div", { className: "pp-tabs pp-sub-tabs" }, /* @__PURE__ */ (0, import_react.createElement)("button", { className: "pp-tab", "data-active": bodyView === "pretty", onClick: () => setBodyView("pretty") }, "\u7F8E\u5316"), /* @__PURE__ */ (0, import_react.createElement)("button", { className: "pp-tab", "data-active": bodyView === "raw", onClick: () => setBodyView("raw") }, "\u539F\u6587")), /* @__PURE__ */ (0, import_react.createElement)("pre", { className: "pp-pre pp-pre-scroll", style: { marginTop: "var(--sp-2)" } }, bodyView === "pretty" ? prettyBody(resp.body) : bodyText(resp.body)));
  } else if (tab === "headers") {
    tabBody = /* @__PURE__ */ (0, import_react.createElement)("div", { className: "pp-table-wrap" }, /* @__PURE__ */ (0, import_react.createElement)(ParamTable, { rows: headerRows, readOnly: true, columns: ["key", "value"], emptyText: "\u65E0\u54CD\u5E94\u5934" }));
  } else if (tab === "cookies") {
    tabBody = cookieRows.length === 0 ? /* @__PURE__ */ (0, import_react.createElement)(EmptyState, { text: "\u65E0 Cookies" }) : /* @__PURE__ */ (0, import_react.createElement)("div", { className: "pp-table-wrap" }, /* @__PURE__ */ (0, import_react.createElement)("table", { className: "pp-table" }, /* @__PURE__ */ (0, import_react.createElement)("thead", null, /* @__PURE__ */ (0, import_react.createElement)("tr", null, COOKIE_COLS.map((col) => /* @__PURE__ */ (0, import_react.createElement)("th", { key: col.title, style: col.width ? { width: col.width } : void 0 }, col.title)))), /* @__PURE__ */ (0, import_react.createElement)("tbody", null, cookieRows.map((row, i) => /* @__PURE__ */ (0, import_react.createElement)("tr", { key: i }, /* @__PURE__ */ (0, import_react.createElement)("td", { className: "pp-table-mono" }, row.name || "-"), /* @__PURE__ */ (0, import_react.createElement)("td", { className: "pp-table-mono" }, row.value || "-"), /* @__PURE__ */ (0, import_react.createElement)("td", { className: "pp-muted" }, row.attrs || "-"))))));
  } else if (tab === "request") {
    tabBody = req ? /* @__PURE__ */ (0, import_react.createElement)("div", null, /* @__PURE__ */ (0, import_react.createElement)("div", { className: "pp-toolbar-inline" }, /* @__PURE__ */ (0, import_react.createElement)("span", { className: "pp-method", "data-method": String(req.method || "GET").toUpperCase() }, String(req.method || "GET").toUpperCase()), /* @__PURE__ */ (0, import_react.createElement)("span", { className: "pp-mono pp-ellipsis", title: req.url || "" }, req.url || "-")), /* @__PURE__ */ (0, import_react.createElement)("div", { className: "pp-table-wrap", style: { marginTop: "var(--sp-2)" } }, /* @__PURE__ */ (0, import_react.createElement)(ParamTable, { rows: headersToRows(req.headers), readOnly: true, columns: ["key", "value"], emptyText: "\u65E0\u8BF7\u6C42\u5934" })), bodyText(req.body) ? /* @__PURE__ */ (0, import_react.createElement)("pre", { className: "pp-pre pp-pre-scroll", style: { marginTop: "var(--sp-2)" } }, bodyText(req.body)) : null) : /* @__PURE__ */ (0, import_react.createElement)(EmptyState, { text: "\u65E0\u8BF7\u6C42\u5FEB\u7167" });
  } else if (tab === "tests") {
    tabBody = testItems.length === 0 ? /* @__PURE__ */ (0, import_react.createElement)(EmptyState, { text: "\u65E0\u65AD\u8A00" }) : /* @__PURE__ */ (0, import_react.createElement)("div", { className: "pp-list" }, testItems.map((item, i) => /* @__PURE__ */ (0, import_react.createElement)("div", { key: i }, /* @__PURE__ */ (0, import_react.createElement)("div", { className: "pp-result-row" }, /* @__PURE__ */ (0, import_react.createElement)("span", { className: item && item.passed ? "pp-pill pp-pill-ok" : "pp-pill pp-pill-bad" }, item && item.passed ? "\u901A\u8FC7" : "\u5931\u8D25"), /* @__PURE__ */ (0, import_react.createElement)("span", { className: "pp-ellipsis" }, item && item.name ? String(item.name) : "-"), item && item.error ? /* @__PURE__ */ (0, import_react.createElement)("span", { className: "pp-meta" }, errText3(item.error)) : null, /* @__PURE__ */ (0, import_react.createElement)(
      "button",
      {
        type: "button",
        className: "pp-json-viewer-btn",
        style: { marginLeft: "auto" },
        title: "\u67E5\u770B",
        onClick: () => setOpenTest(openTest === i ? null : i)
      },
      /* @__PURE__ */ (0, import_react.createElement)(
        "svg",
        {
          viewBox: "0 0 24 24",
          width: "14",
          height: "14",
          fill: "none",
          stroke: "currentColor",
          strokeWidth: "1.4",
          strokeLinecap: "round",
          strokeLinejoin: "round",
          "aria-hidden": "true"
        },
        /* @__PURE__ */ (0, import_react.createElement)("path", { d: "M2 12s3.6-6 10-6 10 6 10 6-3.6 6-10 6-10-6-10-6z" }),
        /* @__PURE__ */ (0, import_react.createElement)("circle", { cx: "12", cy: "12", r: "2.6" })
      )
    )), openTest === i ? /* @__PURE__ */ (0, import_react.createElement)("pre", { className: "pp-pre pp-pre-scroll" }, JSON.stringify(item, null, 2)) : null)));
  } else {
    tabBody = logText ? /* @__PURE__ */ (0, import_react.createElement)("pre", { className: "pp-pre pp-pre-scroll" }, logText) : /* @__PURE__ */ (0, import_react.createElement)(EmptyState, { text: "\u65E0\u65E5\u5FD7" });
  }
  return /* @__PURE__ */ (0, import_react.createElement)("div", { "data-response-panel": "" }, /* @__PURE__ */ (0, import_react.createElement)("div", { className: "pp-resp-head" }, /* @__PURE__ */ (0, import_react.createElement)("span", { className: "pp-resp-title" }, "\u8FD4\u56DE\u54CD\u5E94"), /* @__PURE__ */ (0, import_react.createElement)("div", { className: "pp-toolbar-inline" }, /* @__PURE__ */ (0, import_react.createElement)("span", { className: "pp-meta" }, "\u6821\u9A8C\u54CD\u5E94"), /* @__PURE__ */ (0, import_react.createElement)("span", { className: "pp-pill " + statusToneClass(resp.status) }, resp.status ? resp.status : "\u2014"))), sendingBar, statusBar, copyError ? /* @__PURE__ */ (0, import_react.createElement)("p", { className: "pp-note pp-note-bad" }, copyError) : null, errorMsg ? /* @__PURE__ */ (0, import_react.createElement)("p", { className: "pp-note pp-note-bad" }, errorMsg) : /* @__PURE__ */ (0, import_react.createElement)("div", null, /* @__PURE__ */ (0, import_react.createElement)("div", { className: "pp-resp-tabs" }, RESPONSE_TABS.map((t) => /* @__PURE__ */ (0, import_react.createElement)("button", { key: t.id, className: "pp-tab", "data-active": tab === t.id, onClick: () => setTab(t.id) }, tabTitle(t, counts)))), /* @__PURE__ */ (0, import_react.createElement)("div", { className: "pp-debug-tabbody" }, tabBody)));
}

// src/client/pages/debug.jsx
(window.__postapiQueue = window.__postapiQueue || []).push(["debug", DebugPage]);
var METHODS2 = ["GET", "POST", "PUT", "DELETE", "PATCH", "HEAD", "OPTIONS"];
var AUTH_TYPES = ["none", "bearer", "basic", "apikey"];
var AUTH_LABEL2 = { none: "\u65E0\u8BA4\u8BC1", bearer: "Bearer", basic: "Basic", apikey: "API Key" };
var MOCK_PROJECT3 = {
  id: "proj_demo01",
  name: "\u8BA2\u5355\u4E2D\u5FC3\uFF08\u793A\u4F8B\u6570\u636E\uFF09",
  environments: [
    {
      id: "env_01",
      name: "\u5F00\u53D1\u73AF\u5883",
      baseUrl: "https://api.example.test",
      isDefault: true,
      variables: [{ key: "token", value: "demo-token", enabled: true, secret: false }]
    },
    { id: "env_02", name: "\u751F\u4EA7\u73AF\u5883", baseUrl: "https://api.example.com", isDefault: false, variables: [] }
  ],
  globals: { variables: [{ key: "apiKey", value: "demo-key", enabled: true, secret: false }] },
  folders: [{ id: "fld_01", name: "\u8BA2\u5355\u7BA1\u7406", parentId: null, order: 0 }],
  endpoints: [
    {
      id: "ep_1001",
      name: "\u67E5\u8BE2\u8BA2\u5355\u5217\u8868",
      folderId: "fld_01",
      method: "GET",
      url: "/api/v1/orders",
      params: [
        { key: "page", value: "1", enabled: true, type: "number", description: "", required: false },
        { key: "pageSize", value: "20", enabled: true, type: "number", description: "", required: false }
      ],
      pathParams: [],
      headers: [{ key: "Accept", value: "application/json", enabled: true, type: "string", description: "", required: false }],
      cookies: [],
      body: { type: "none", content: "" },
      auth: { type: "bearer", token: "{{token}}", username: "", password: "", key: "", value: "", addTo: "header" },
      responses: [{
        id: "res_a",
        name: "\u6210\u529F",
        code: 200,
        contentType: "application/json",
        body: '{\n  "code": 0,\n  "data": { "total": 42, "items": [] }\n}',
        headers: [],
        enabled: true,
        isDefault: true
      }]
    },
    {
      id: "ep_1002",
      name: "\u521B\u5EFA\u8BA2\u5355",
      folderId: "fld_01",
      method: "POST",
      url: "/api/v1/orders",
      params: [],
      pathParams: [],
      headers: [{ key: "Content-Type", value: "application/json", enabled: true, type: "string", description: "", required: true }],
      cookies: [],
      body: { type: "json", content: '{\n  "skuId": "SKU-1001",\n  "quantity": 2\n}' },
      auth: { type: "bearer", token: "{{token}}", username: "", password: "", key: "", value: "", addTo: "header" },
      responses: [{
        id: "res_b",
        name: "\u521B\u5EFA\u6210\u529F",
        code: 201,
        contentType: "application/json",
        body: '{\n  "code": 0,\n  "data": { "orderId": "ORD-002" }\n}',
        headers: [],
        enabled: true,
        isDefault: true
      }]
    }
  ]
};
var TABS = [
  { id: "params", label: "Params" },
  { id: "body", label: "Body" },
  { id: "headers", label: "Headers" },
  { id: "cookies", label: "Cookies" },
  { id: "auth", label: "Auth" },
  { id: "pre", label: "\u524D\u7F6E\u64CD\u4F5C" },
  { id: "post", label: "\u540E\u7F6E\u64CD\u4F5C" },
  { id: "db", label: "\u6570\u636E\u5E93" },
  { id: "settings", label: "\u8BBE\u7F6E" },
  { id: "projSettings", label: "\u9879\u76EE\u8BBE\u7F6E" }
];
var WS_TABS = [
  { id: "params", label: "Params" },
  { id: "headers", label: "Headers" }
];
var RPC_TABS = [
  { id: "params", label: "Params" },
  { id: "headers", label: "Headers" }
];
function emptyRpcDraft(ep) {
  return {
    rpcAddress: "",
    rpcProto: "",
    rpcService: "",
    rpcMethod: "",
    rpcMessage: "",
    rpcInterface: "",
    rpcVersion: "",
    rpcGroup: "",
    rpcParamTypes: "",
    rpcArgs: "",
    rpcGeneric: true,
    ...ep && typeof ep === "object" ? {
      rpcAddress: ep.rpcAddress == null ? "" : String(ep.rpcAddress),
      rpcProto: ep.rpcProto == null ? "" : String(ep.rpcProto),
      rpcService: ep.rpcService == null ? "" : String(ep.rpcService),
      rpcMethod: ep.rpcMethod == null ? "" : String(ep.rpcMethod),
      rpcMessage: ep.rpcMessage == null ? "" : String(ep.rpcMessage),
      rpcInterface: ep.rpcInterface == null ? "" : String(ep.rpcInterface),
      rpcVersion: ep.rpcVersion == null ? "" : String(ep.rpcVersion),
      rpcGroup: ep.rpcGroup == null ? "" : String(ep.rpcGroup),
      rpcParamTypes: ep.rpcParamTypes == null ? "" : String(ep.rpcParamTypes),
      rpcArgs: ep.rpcArgs == null ? "" : String(ep.rpcArgs),
      rpcGeneric: ep.rpcGeneric === false ? false : true
    } : {}
  };
}
function emptyProjSettings(project) {
  const s = project && project.settings && typeof project.settings === "object" ? project.settings : {};
  const gp = s.globalParams && typeof s.globalParams === "object" ? s.globalParams : {};
  const ga = s.globalAuth && typeof s.globalAuth === "object" ? s.globalAuth : {};
  const rows = (v) => Array.isArray(v) ? v.map((r) => ({ ...r })) : [];
  return {
    name: project && project.name || "",
    description: project && project.description || "",
    globalParams: { headers: rows(gp.headers), query: rows(gp.query), cookies: rows(gp.cookies) },
    globalAuth: {
      type: ga.type || "none",
      token: ga.token == null ? "" : String(ga.token),
      username: ga.username == null ? "" : String(ga.username),
      password: ga.password == null ? "" : String(ga.password),
      key: ga.key == null ? "" : String(ga.key),
      value: ga.value == null ? "" : String(ga.value),
      addTo: ga.addTo || "header"
    },
    preScript: s.preScript == null ? "" : String(s.preScript),
    postScript: s.postScript == null ? "" : String(s.postScript)
  };
}
var DB_TYPES = [
  { id: "sqlite", label: "SQLite\uFF08node \u5185\u7F6E\u9A71\u52A8\uFF09" },
  { id: "mysql", label: "MySQL\uFF08\u5B98\u65B9 mysql2\uFF09" },
  { id: "postgresql", label: "PostgreSQL\uFF08\u5B98\u65B9 pg\uFF09" },
  { id: "gaussdb", label: "GaussDB / openGauss\uFF08\u5B98\u65B9 gaussdb-node\uFF09" },
  { id: "mssql", label: "SQL Server\uFF08\u5B98\u65B9 mssql\uFF09" },
  { id: "oracle", label: "Oracle\uFF08\u5B98\u65B9 oracledb\uFF09" },
  { id: "mongodb", label: "MongoDB\uFF08\u5B98\u65B9 mongodb\uFF09" },
  { id: "redis", label: "Redis\uFF08\u5B98\u65B9 redis\uFF09" }
];
var DB_DEFAULT_PORT = { mysql: "3306\uFF08\u9ED8\u8BA4\uFF09", postgresql: "5432\uFF08\u9ED8\u8BA4\uFF09", gaussdb: "5432\uFF08\u9ED8\u8BA4\uFF0CDWS \u5E38\u89C1 8000\uFF09", mssql: "1433\uFF08\u9ED8\u8BA4\uFF09", oracle: "1521\uFF08\u9ED8\u8BA4\uFF09", redis: "6379\uFF08\u9ED8\u8BA4\uFF09" };
var DB_SSL_TYPES = ["mysql", "postgresql", "gaussdb", "mssql", "redis"];
var PROJ_SUBTABS = [
  { id: "basic", label: "\u57FA\u672C\u4FE1\u606F" },
  { id: "globalParams", label: "\u5168\u5C40\u53C2\u6570" },
  { id: "globalAuth", label: "\u5168\u5C40\u8BA4\u8BC1" },
  { id: "scripts", label: "\u524D\u540E\u7F6E\u811A\u672C" }
];
var REPLAY_KEY = "postapi.debug.replay";
var TARGET_KEY = "postapi.debug.target";
var DRAFT_KEY2 = "postapi.debug.draft";
function resolveApi2() {
  return typeof window !== "undefined" ? window.__postapiApi : null;
}
function errText4(err) {
  return err && err.message ? err.message : String(err);
}
function parseJsonArray(text) {
  const raw = String(text == null ? "" : text).trim();
  if (!raw) return [];
  try {
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : null;
  } catch {
    return null;
  }
}
function blankDraft() {
  return {
    id: "",
    name: "",
    folderId: null,
    method: "GET",
    protocol: "http",
    url: "",
    params: [],
    pathParams: [],
    headers: [],
    cookies: [],
    body: { type: "none", content: "" },
    auth: { type: "none", token: "", username: "", password: "", key: "", value: "", addTo: "header" },
    responses: [],
    preScript: "",
    postScript: "",
    assertions: [],
    extractors: [],
    waitMs: 0,
    ...emptyRpcDraft(null)
  };
}
function emptyDraft(ep) {
  const base = blankDraft();
  if (!ep) return base;
  const rows = (v) => Array.isArray(v) ? v.map((r) => ({ ...r })) : [];
  return {
    ...base,
    id: ep.id || "",
    name: ep.name || "",
    folderId: ep.folderId || null,
    method: ep.method || "GET",
    protocol: ep && ep.protocol || "http",
    url: ep.url || "",
    params: rows(ep.params),
    pathParams: rows(ep.pathParams),
    headers: rows(ep.headers),
    cookies: rows(ep.cookies),
    body: { type: ep.body && ep.body.type || "none", content: ep.body && ep.body.content || "" },
    auth: {
      type: ep.auth && ep.auth.type || "none",
      token: ep.auth && ep.auth.token || "",
      username: ep.auth && ep.auth.username || "",
      password: ep.auth && ep.auth.password || "",
      key: ep.auth && ep.auth.key || "",
      value: ep.auth && ep.auth.value || "",
      addTo: ep.auth && ep.auth.addTo || "header"
    },
    responses: rows(ep.responses),
    preScript: ep.preScript || "",
    // 前后置脚本 / 断言 / 提取变量 / 发送前等待（「前置操作 / 后置操作」与「等待时间」）
    assertions: Array.isArray(ep.assertions) ? ep.assertions.map((a) => ({ ...a })) : [],
    extractors: Array.isArray(ep.extractors) ? ep.extractors.map((x) => ({ ...x })) : [],
    waitMs: Number.isFinite(ep.waitMs) ? ep.waitMs : 0,
    // RPC（gRPC / Dubbo）草稿字段：地址沿用 url 输入框，其余独立字段
    ...emptyRpcDraft(ep)
  };
}
function readReplay() {
  try {
    const raw = typeof localStorage !== "undefined" ? localStorage.getItem(REPLAY_KEY) : null;
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === "object" ? parsed : null;
  } catch {
    return null;
  }
}
function readDebugTarget() {
  try {
    const raw = typeof localStorage !== "undefined" ? localStorage.getItem(TARGET_KEY) : null;
    if (!raw) return null;
    localStorage.removeItem(TARGET_KEY);
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== "object") return null;
    return { projectId: String(parsed.projectId || ""), endpointId: String(parsed.endpointId || "") };
  } catch {
    return null;
  }
}
function readStoredDraft() {
  try {
    const raw = typeof localStorage !== "undefined" ? localStorage.getItem(DRAFT_KEY2) : null;
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === "object" ? parsed : null;
  } catch {
    return null;
  }
}
function writeStoredDraft(draft) {
  try {
    if (typeof localStorage === "undefined") return false;
    localStorage.setItem(DRAFT_KEY2, JSON.stringify(draft || {}));
    return true;
  } catch {
    return false;
  }
}
function collectVarRefs(draft) {
  const found = [];
  const push = (text) => {
    const re = /\{\{\s*([^}\s]+)\s*\}\}/g;
    let m;
    const src = String(text == null ? "" : text);
    while (m = re.exec(src)) if (found.indexOf(m[1]) < 0) found.push(m[1]);
  };
  if (!draft) return found;
  push(draft.url);
  for (const rows of [draft.params, draft.pathParams, draft.headers, draft.cookies]) {
    for (const r of Array.isArray(rows) ? rows : []) {
      push(r && r.key);
      push(r && r.value);
    }
  }
  if (draft.body) push(draft.body.content);
  if (draft.auth) {
    push(draft.auth.token);
    push(draft.auth.value);
  }
  return found;
}
function varTable(project, envId) {
  const table = {};
  const globals = project && project.globals && Array.isArray(project.globals.variables) ? project.globals.variables : [];
  for (const v of globals) if (v && v.enabled !== false && v.key) table[v.key] = v.value;
  const envs = project && Array.isArray(project.environments) ? project.environments : [];
  const env = envs.find((e) => e.id === envId) || envs.find((e) => e.isDefault) || envs[0];
  for (const v of env && Array.isArray(env.variables) ? env.variables : []) {
    if (v && v.enabled !== false && v.key) table[v.key] = v.value;
  }
  return { table, env };
}
function joinUrl2(baseUrl, url) {
  const raw = String(url || "");
  if (/^https?:\/\//i.test(raw)) return raw;
  const base = String(baseUrl || "").replace(/\/+$/, "");
  if (!base) return raw;
  return base + (raw.charAt(0) === "/" ? raw : "/" + raw);
}
function appendCommonHeaders(rows, limit = 3) {
  const list = Array.isArray(rows) ? rows.slice() : [];
  const exists = (key) => list.some((r) => String(r && r.key || "").trim().toLowerCase() === String(key).toLowerCase());
  let added = 0;
  for (const h of Array.isArray(COMMON_HEADERS) ? COMMON_HEADERS : []) {
    if (added >= limit) break;
    if (!h || !h.key || exists(h.key)) continue;
    list.push({
      key: h.key,
      value: h.value == null ? "" : h.value,
      enabled: true,
      type: "string",
      required: false,
      description: h.description == null ? "" : h.description
    });
    added += 1;
  }
  return list;
}
function prettyJson(text) {
  if (text == null) return "";
  try {
    return JSON.stringify(JSON.parse(text), null, 2);
  } catch {
    return text == null ? "" : String(text);
  }
}
function responseExample(resp, name) {
  const headers = resp && resp.headers && typeof resp.headers === "object" ? Object.keys(resp.headers).map((k) => ({ key: k, value: String(resp.headers[k]) })) : [];
  return {
    id: "",
    name: name || "\u8C03\u8BD5\u4FDD\u5B58",
    code: Number(resp && resp.status) || 200,
    contentType: resp && resp.headers && (resp.headers["content-type"] || resp.headers["Content-Type"]) || "application/json",
    body: resp && resp.body || "",
    schema: null,
    headers,
    enabled: true,
    isDefault: false
  };
}
function toWsUrl(raw) {
  const url = String(raw || "");
  if (/^wss?:\/\//i.test(url)) return url;
  return url.replace(/^https:\/\//i, "wss://").replace(/^http:\/\//i, "ws://");
}
function buildWsPayload(draft, finalUrl, variables) {
  return {
    url: toWsUrl(finalUrl),
    params: (Array.isArray(draft.params) ? draft.params : []).filter((p) => p && p.enabled !== false && p.key),
    headers: (Array.isArray(draft.headers) ? draft.headers : []).filter((h) => h && h.enabled !== false && h.key),
    auth: draft.auth || { type: "none" },
    variables
  };
}
var WS_DIR_LABEL = { out: "\u2192", in: "\u2190", system: "\u25CF" };
function wsTime(at) {
  const raw = String(at || "");
  return raw.length >= 19 ? raw.slice(11, 19) : raw;
}
function DebugPage({ route, api }) {
  const rootRef = (0, import_react13.useRef)(null);
  const abortRef = (0, import_react13.useRef)({ cancelled: false });
  (0, import_react13.useEffect)(() => applyTheme(rootRef.current), []);
  const apiRef = resolveApi2() || api;
  const [projects, setProjects] = (0, import_react13.useState)([]);
  const [projectId, setProjectId] = (0, import_react13.useState)("");
  const [project, setProject] = (0, import_react13.useState)(null);
  const [isMock, setIsMock] = (0, import_react13.useState)(false);
  const [error, setError] = (0, import_react13.useState)("");
  const [notice, setNotice] = (0, import_react13.useState)("");
  const [envId, setEnvId] = (0, import_react13.useState)("");
  const [endpointId, setEndpointId] = (0, import_react13.useState)(() => route && route.arg || "");
  const [target, setTarget] = (0, import_react13.useState)(() => readDebugTarget());
  const [draft, setDraft] = (0, import_react13.useState)(() => ({ ...blankDraft(), ...readStoredDraft() || {} }));
  const [tab, setTab] = (0, import_react13.useState)("params");
  const [resp, setResp] = (0, import_react13.useState)(null);
  const [sending, setSending] = (0, import_react13.useState)(false);
  const [timeoutMs, setTimeoutMs] = (0, import_react13.useState)(3e4);
  const [urlFocused, setUrlFocused] = (0, import_react13.useState)(false);
  const [collapsed, setCollapsed] = (0, import_react13.useState)({});
  const [endpointFilter, setEndpointFilter] = (0, import_react13.useState)("");
  const [savedHint, setSavedHint] = (0, import_react13.useState)("");
  const [wsState, setWsState] = (0, import_react13.useState)({ id: "", status: "idle", messages: [], error: null });
  const [wsInput, setWsInput] = (0, import_react13.useState)("");
  const wsIndexRef = (0, import_react13.useRef)(0);
  const wsTimerRef = (0, import_react13.useRef)(null);
  const [dbConfig, setDbConfig] = (0, import_react13.useState)({ type: "sqlite", path: "", url: "", host: "", port: "", user: "", password: "", database: "", ssl: false });
  const [dbSql, setDbSql] = (0, import_react13.useState)("SELECT 1");
  const [dbHint, setDbHint] = (0, import_react13.useState)("");
  const [dbResult, setDbResult] = (0, import_react13.useState)(null);
  const [dbBusy, setDbBusy] = (0, import_react13.useState)(false);
  const [projSettings, setProjSettings] = (0, import_react13.useState)(() => emptyProjSettings(MOCK_PROJECT3));
  const [projSub, setProjSub] = (0, import_react13.useState)("basic");
  const [projSaveHint, setProjSaveHint] = (0, import_react13.useState)("");
  const [projSaveBad, setProjSaveBad] = (0, import_react13.useState)(false);
  (0, import_react13.useEffect)(() => {
    const storage = apiRef && apiRef.storage;
    if (!storage || typeof storage.listProjects !== "function") {
      setProject(MOCK_PROJECT3);
      setIsMock(true);
      const envs2 = MOCK_PROJECT3.environments;
      const def = envs2.find((e) => e.isDefault) || envs2[0];
      setEnvId(def ? def.id : "");
      return void 0;
    }
    let cancelled = false;
    Promise.resolve().then(() => storage.listProjects()).then((list) => {
      if (cancelled) return;
      setProjects(Array.isArray(list) ? list : []);
      setIsMock(false);
      setError("");
      if (target && target.projectId && Array.isArray(list) && list.some((p) => p && p.id === target.projectId)) {
        return Promise.resolve().then(() => storage.getProject(target.projectId)).then((data) => {
          if (cancelled || !data) return;
          setProjectId(target.projectId);
          setProject(data);
          setProjSettings(emptyProjSettings(data));
          const envs2 = Array.isArray(data.environments) ? data.environments : [];
          const def = envs2.find((e) => e.isDefault) || envs2[0];
          setEnvId(def ? def.id : "");
          const list2 = Array.isArray(data.endpoints) ? data.endpoints : [];
          const hit = target.endpointId ? list2.find((e) => e && e.id === target.endpointId) : null;
          if (hit) {
            setEndpointId(hit.id);
            setDraft(emptyDraft(hit));
          }
          setTarget(null);
        });
      }
      return void 0;
    }).catch((err) => {
      if (cancelled) return;
      setProject(MOCK_PROJECT3);
      setIsMock(true);
      setError("\u8BFB\u53D6\u9879\u76EE\u5217\u8868\u5931\u8D25\uFF1A" + errText4(err));
    });
    return () => {
      cancelled = true;
    };
  }, [apiRef, target]);
  (0, import_react13.useEffect)(() => {
    const snap = readReplay();
    if (!snap) return;
    setDraft((prev) => ({
      ...prev,
      method: snap.method || prev.method,
      url: snap.url || prev.url,
      headers: Array.isArray(snap.headers) && snap.headers.length ? snap.headers.map((h) => ({ enabled: true, type: "string", required: false, description: "", ...h })) : prev.headers,
      body: typeof snap.body === "string" && snap.body ? { ...prev.body, type: prev.body.type === "none" ? "json" : prev.body.type, content: snap.body } : prev.body
    }));
    try {
      localStorage.removeItem(REPLAY_KEY);
    } catch {
    }
  }, []);
  const endpoints = (0, import_react13.useMemo)(() => Array.isArray(project && project.endpoints) ? project.endpoints : [], [project]);
  const envs = (0, import_react13.useMemo)(() => Array.isArray(project && project.environments) ? project.environments : [], [project]);
  const { table, env } = (0, import_react13.useMemo)(() => varTable(project, envId), [project, envId]);
  const varRefs = (0, import_react13.useMemo)(() => collectVarRefs(draft), [draft]);
  const missingVars = (0, import_react13.useMemo)(() => varRefs.filter((k) => !(k in table)), [varRefs, table]);
  const finalUrl = (0, import_react13.useMemo)(() => {
    const raw = String(draft.url || "");
    if (/^wss?:\/\//i.test(raw)) return raw;
    if (draft.protocol === "grpc" || draft.protocol === "dubbo") return raw;
    return joinUrl2(env && env.baseUrl, raw);
  }, [env, draft.url, draft.protocol]);
  const wsMode = draft.protocol === "websocket";
  const grpcMode = draft.protocol === "grpc";
  const dubboMode = draft.protocol === "dubbo";
  const rpcMode = grpcMode || dubboMode;
  const activeTabs = wsMode ? WS_TABS : rpcMode ? RPC_TABS : TABS;
  const dbConnections = (0, import_react13.useMemo)(
    () => project && project.settings && Array.isArray(project.settings.dbConnections) ? project.settings.dbConnections : [],
    [project]
  );
  const pollWsMessages = () => {
    const wsApi = apiRef && apiRef.ws;
    if (!wsApi || typeof wsApi.messages !== "function" || !wsState.id) return;
    wsApi.messages({ id: wsState.id, since: wsIndexRef.current }).then((result) => {
      if (!result || result.ok === false) return;
      if (Array.isArray(result.messages) && result.messages.length) {
        setWsState((prev) => ({ ...prev, messages: [...prev.messages, ...result.messages], status: result.status || prev.status }));
      } else {
        setWsState((prev) => ({ ...prev, status: result.status || prev.status }));
      }
      if (Number.isFinite(result.lastIndex)) wsIndexRef.current = result.lastIndex;
    }).catch(() => {
    });
  };
  (0, import_react13.useEffect)(() => {
    if (wsTimerRef.current) {
      clearInterval(wsTimerRef.current);
      wsTimerRef.current = null;
    }
    if (wsState.status !== "open" || !wsState.id) return void 0;
    wsTimerRef.current = setInterval(pollWsMessages, 1e3);
    return () => {
      if (wsTimerRef.current) {
        clearInterval(wsTimerRef.current);
        wsTimerRef.current = null;
      }
    };
  }, [wsState.status, wsState.id, apiRef]);
  (0, import_react13.useEffect)(() => () => {
    if (wsTimerRef.current) clearInterval(wsTimerRef.current);
  }, []);
  const patch = (field, value) => setDraft((prev) => ({ ...prev, [field]: value }));
  const patchAuth = (field, value) => setDraft((prev) => ({ ...prev, auth: { ...prev.auth, [field]: value } }));
  const addCommonHeaders = () => setDraft((prev) => ({ ...prev, headers: appendCommonHeaders(prev.headers, 3) }));
  const openProject = (id) => {
    setProjectId(id);
    setError("");
    setNotice("");
    setResp(null);
    if (!id) {
      setProject(null);
      setEndpointId("");
      setDraft(blankDraft());
      setEnvId("");
      return;
    }
    const storage = apiRef && apiRef.storage;
    if (!storage || typeof storage.getProject !== "function") return;
    Promise.resolve().then(() => storage.getProject(id)).then((data) => {
      if (!data) return;
      setProject(data);
      setIsMock(false);
      const list = Array.isArray(data.environments) ? data.environments : [];
      const def = list.find((e) => e.isDefault) || list[0];
      setEnvId(def ? def.id : "");
    }).catch((err) => setError("\u8BFB\u53D6\u9879\u76EE\u5931\u8D25\uFF1A" + errText4(err)));
  };
  const openEndpoint = (id) => {
    setEndpointId(id);
    setResp(null);
    setNotice("");
    const hit = endpoints.find((e) => e && e.id === id);
    setDraft(hit ? emptyDraft(hit) : blankDraft());
  };
  const treeProject = (0, import_react13.useMemo)(() => {
    if (!project) return null;
    const kw = String(endpointFilter || "").trim().toLowerCase();
    if (!kw) return project;
    const endpoints2 = (Array.isArray(project.endpoints) ? project.endpoints : []).filter((e) => e && (String(e.name || "").toLowerCase().includes(kw) || String(e.url || "").toLowerCase().includes(kw) || String(e.method || "").toLowerCase().includes(kw)));
    return { ...project, endpoints: endpoints2 };
  }, [project, endpointFilter]);
  const renderTree = (proj) => {
    const folders = (Array.isArray(proj && proj.folders) ? proj.folders : []).filter(Boolean);
    const eps = (Array.isArray(proj && proj.endpoints) ? proj.endpoints : []).filter(Boolean);
    const byOrder2 = (a, b) => (Number(a && a.order) || 0) - (Number(b && b.order) || 0);
    const indent = (depth) => {
      const step = Math.max(0, (Number(depth) || 1) - 1);
      return step ? { paddingLeft: "calc(var(--sp-4) * " + step + ")" } : void 0;
    };
    const endpointRow = (ep, depth) => /* @__PURE__ */ (0, import_react.createElement)(
      "div",
      {
        key: ep.id,
        className: "pp-tree-row pp-tree-node",
        "data-depth": depth,
        "data-active": ep.id === endpointId ? "true" : "false",
        style: indent(depth),
        onClick: () => openEndpoint(ep.id)
      },
      /* @__PURE__ */ (0, import_react.createElement)("span", { className: "pp-method", "data-method": ep.method }, ep.method),
      /* @__PURE__ */ (0, import_react.createElement)("span", { className: "pp-ellipsis" }, ep.name || "\u672A\u547D\u540D\u63A5\u53E3")
    );
    const folderRow = (folder, depth) => {
      const children = folders.filter((x) => x.parentId === folder.id).sort(byOrder2);
      const own = eps.filter((x) => x.folderId === folder.id).sort(byOrder2);
      const isCollapsed = Boolean(collapsed[folder.id]);
      return /* @__PURE__ */ (0, import_react.createElement)("div", { key: folder.id }, /* @__PURE__ */ (0, import_react.createElement)(
        "div",
        {
          className: "pp-tree-row pp-tree-node",
          "data-depth": depth,
          style: indent(depth),
          onClick: () => setCollapsed((prev) => ({ ...prev, [folder.id]: !prev[folder.id] }))
        },
        /* @__PURE__ */ (0, import_react.createElement)("span", { className: "pp-tree-caret" }, isCollapsed ? "\u25B8" : "\u25BE"),
        /* @__PURE__ */ (0, import_react.createElement)("span", { className: "pp-ellipsis" }, (folder.name || "\u672A\u547D\u540D\u76EE\u5F55") + "(" + own.length + ")")
      ), isCollapsed ? null : /* @__PURE__ */ (0, import_react.createElement)("div", null, children.map((child) => folderRow(child, depth + 1)), own.map((ep) => endpointRow(ep, depth + 1))));
    };
    const tops = folders.filter((x) => x.parentId == null || x.parentId === "").sort(byOrder2);
    const known = new Set(folders.map((x) => x.id));
    const loose = eps.filter((x) => x.folderId == null || x.folderId === "" || !known.has(x.folderId)).sort(byOrder2);
    return /* @__PURE__ */ (0, import_react.createElement)("div", null, /* @__PURE__ */ (0, import_react.createElement)("div", { className: "pp-tree-group", "data-depth": "1" }, proj && proj.name || "\u9ED8\u8BA4\u6A21\u5757"), tops.map((folder) => folderRow(folder, 2)), loose.length > 0 ? /* @__PURE__ */ (0, import_react.createElement)("div", null, /* @__PURE__ */ (0, import_react.createElement)("div", { className: "pp-tree-group", "data-depth": "2" }, "\u672A\u5F52\u7C7B"), loose.map((ep) => endpointRow(ep, 3))) : null);
  };
  const gotoNewEndpoint = () => {
    window.location.hash = "#/doc?new=1";
  };
  const sidePanel = /* @__PURE__ */ (0, import_react.createElement)("nav", { className: "pp-panel", "aria-label": "\u63A5\u53E3\u76EE\u5F55" }, /* @__PURE__ */ (0, import_react.createElement)("div", { className: "pp-sider-title" }, /* @__PURE__ */ (0, import_react.createElement)("span", { className: "pp-sider-title-name" }, project ? project.name || project.id || "\u9ED8\u8BA4\u9879\u76EE" : "\u9ED8\u8BA4\u9879\u76EE"), /* @__PURE__ */ (0, import_react.createElement)("span", { className: "pp-sider-title-tag" }, endpoints.length)), /* @__PURE__ */ (0, import_react.createElement)("div", { className: "pp-sider-tree" }, /* @__PURE__ */ (0, import_react.createElement)("div", { className: "pp-sider-head" }, /* @__PURE__ */ (0, import_react.createElement)(
    "input",
    {
      className: "pp-input pp-input-sm",
      type: "search",
      value: endpointFilter,
      placeholder: "\u641C\u7D22\u63A5\u53E3 / URL",
      "aria-label": "\u641C\u7D22\u63A5\u53E3",
      onChange: (e) => setEndpointFilter(e.target.value)
    }
  ), /* @__PURE__ */ (0, import_react.createElement)("button", { className: "pp-btn pp-btn-sm pp-btn-primary", onClick: gotoNewEndpoint }, "+ \u65B0\u5EFA\u63A5\u53E3")), treeProject ? /* @__PURE__ */ (0, import_react.createElement)("div", { className: "pp-tree" }, renderTree(treeProject)) : /* @__PURE__ */ (0, import_react.createElement)(EmptyState, { text: "\u6682\u65E0\u9879\u76EE", hint: "\u5728\u603B\u89C8\u9875\u65B0\u5EFA\u9879\u76EE\u540E\uFF0C\u8FD9\u91CC\u663E\u793A\u63A5\u53E3\u76EE\u5F55" })));
  const send = () => {
    const requestApi = apiRef && apiRef.request;
    const cancelled = { cancelled: false };
    abortRef.current = cancelled;
    setSending(true);
    setResp(null);
    setNotice("");
    const payload = {
      method: draft.method,
      url: finalUrl,
      params: (draft.params || []).filter((p) => p && p.enabled !== false && p.key),
      headers: (draft.headers || []).filter((h) => h && h.enabled !== false && h.key),
      body: draft.body,
      auth: draft.auth,
      timeoutMs: timeoutMs > 0 ? timeoutMs : 3e4,
      preScript: draft.preScript || void 0,
      postScript: draft.postScript || void 0,
      assertions: Array.isArray(draft.assertions) && draft.assertions.length ? draft.assertions : void 0,
      variables: {
        globals: project && project.globals ? project.globals.variables || [] : [],
        environment: env && Array.isArray(env.variables) ? env.variables : [],
        local: []
      },
      projectId: project && project.id ? project.id : ""
    };
    const ps = project && project.settings && typeof project.settings === "object" ? project.settings : null;
    if (ps && ps.globalParams) payload.globalParams = ps.globalParams;
    if (ps && ps.globalAuth) payload.globalAuth = ps.globalAuth;
    if (ps && ps.preScript) payload.projectPreScript = ps.preScript;
    if (ps && ps.postScript) payload.projectPostScript = ps.postScript;
    if (!String(draft.url || "").trim()) {
      setError("\u53D1\u9001\u5931\u8D25\uFF1A\u5148\u586B\u5199\u8BF7\u6C42\u8DEF\u5F84\u6216\u5B8C\u6574 URL");
      setSending(false);
      return;
    }
    if (!requestApi || typeof requestApi.send !== "function") {
      setResp({
        status: /DELETE|PATCH/.test(draft.method) ? 204 : 200,
        statusText: "OK (mock)",
        headers: { "content-type": "application/json" },
        body: '{\n  "code": 0,\n  "data": { "mock": true }\n}',
        bodySize: 128,
        timeMs: 42,
        request: { method: draft.method, url: finalUrl, headers: {}, body: "" },
        tests: [{ name: "status \u4E3A 2xx", passed: true }],
        logs: []
      });
      setSending(false);
      return;
    }
    const wait = Number(draft.waitMs) > 0 ? Number(draft.waitMs) : 0;
    Promise.resolve().then(() => wait > 0 ? new Promise((resolve) => setTimeout(resolve, wait)) : void 0).then(() => requestApi.send(payload)).then((result) => {
      if (cancelled.cancelled) return;
      setResp(result || {});
      setError("");
    }).catch((err) => {
      if (cancelled.cancelled) return;
      setResp({
        status: 0,
        statusText: "",
        headers: {},
        body: "",
        bodySize: 0,
        timeMs: 0,
        error: { message: errText4(err) }
      });
    }).finally(() => {
      if (!cancelled.cancelled) setSending(false);
    });
  };
  const cancel = () => {
    abortRef.current.cancelled = true;
    setSending(false);
    setError("\u5DF2\u53D6\u6D88\u672C\u6B21\u53D1\u9001\uFF08\u54CD\u5E94\u4E0D\u518D\u56DE\u586B\uFF09");
  };
  const saveExample = () => {
    const storage = apiRef && apiRef.storage;
    if (!project || !draft.id) {
      setNotice("\u4FDD\u5B58\u5931\u8D25\uFF1A\u5148\u9009\u62E9\u6216\u4FDD\u5B58\u4E00\u4E2A\u63A5\u53E3");
      return;
    }
    if (!storage || typeof storage.saveResponse !== "function") {
      setNotice("\u4FDD\u5B58\u5931\u8D25\uFF1Astorage.saveResponse \u4E0D\u53EF\u7528");
      return;
    }
    const example = responseExample(resp, "\u8C03\u8BD5 " + (/* @__PURE__ */ new Date()).toLocaleTimeString());
    Promise.resolve().then(() => storage.saveResponse(project.id, draft.id, example)).then(() => {
      setNotice("\u5DF2\u4FDD\u5B58\u54CD\u5E94\u793A\u4F8B\uFF1A" + example.code);
      setError("");
    }).catch((err) => setNotice("\u4FDD\u5B58\u5931\u8D25\uFF1A" + errText4(err)));
  };
  const saveEndpoint = () => {
    const storage = apiRef && apiRef.storage;
    if (!project || !project.id) {
      setNotice("\u4FDD\u5B58\u5931\u8D25\uFF1A\u5148\u9009\u62E9\u9879\u76EE");
      return;
    }
    if (!storage || typeof storage.saveEndpoint !== "function") {
      setNotice("\u4FDD\u5B58\u5931\u8D25\uFF1Astorage.saveEndpoint \u4E0D\u53EF\u7528");
      return;
    }
    const endpoint = {
      ...draft,
      protocol: wsMode ? "websocket" : draft.protocol || "http",
      name: draft.name || (wsMode ? "WS " : draft.method + " ") + draft.url,
      body: { type: draft.body.type, content: draft.body.content, schema: null, examples: [] },
      mock: (endpoints.find((e) => e && e.id === draft.id) || {}).mock || { enabled: false, delayMs: 0, rules: [] },
      responses: draft.responses.length ? draft.responses : [],
      extractors: Array.isArray(draft.extractors) ? draft.extractors : []
    };
    Promise.resolve().then(() => storage.saveEndpoint(project.id, endpoint)).then((saved) => {
      const final = saved && saved.id ? saved : endpoint;
      setProject((prev) => prev ? {
        ...prev,
        endpoints: prev.endpoints && prev.endpoints.some((e) => e && e.id === final.id) ? prev.endpoints.map((e) => e && e.id === final.id ? final : e) : (prev.endpoints || []).concat([final])
      } : prev);
      setEndpointId(final.id || "");
      setDraft((prev) => ({ ...prev, id: final.id || prev.id }));
      setNotice("\u5DF2\u4FDD\u5B58\uFF1A" + (final.name || ""));
      setError("");
    }).catch((err) => setNotice("\u4FDD\u5B58\u5931\u8D25\uFF1A" + errText4(err)));
  };
  const stageDraft = () => {
    const ok = writeStoredDraft(draft);
    if (ok) {
      setNotice("\u5DF2\u6682\u5B58\u5230\u672C\u5730\u8349\u7A3F\uFF08\u4E0D\u843D\u76D8\u9879\u76EE\uFF09");
      setError("");
    } else {
      setNotice("\u6682\u5B58\u5931\u8D25\uFF1A\u5F53\u524D\u73AF\u5883\u4E0D\u652F\u6301 localStorage");
    }
  };
  const canSaveExample = Boolean(
    resp && resp.status && draft.id && apiRef && apiRef.storage && typeof apiRef.storage.saveResponse === "function"
  );
  const enabledRpcRows = (rows) => (Array.isArray(rows) ? rows : []).filter((r) => r && r.enabled !== false && r.key);
  const rowsToObject = (rows) => {
    const out = {};
    for (const r of enabledRpcRows(rows)) out[String(r.key)] = r.value == null ? "" : String(r.value);
    return out;
  };
  const rpcSend = () => {
    const face = grpcMode ? apiRef && apiRef.grpc : apiRef && apiRef.dubbo;
    const faceName = grpcMode ? "api.grpc" : "api.dubbo";
    const cancelled = { cancelled: false };
    abortRef.current = cancelled;
    const fail = (message) => setResp({ status: 0, statusText: "", headers: {}, body: "", bodySize: 0, timeMs: 0, error: { message } });
    if (!face || typeof face.invoke !== "function") {
      fail(faceName + " \u4E0D\u53EF\u7528\uFF08\u6865\u964D\u7EA7\u6216\u5BBF\u4E3B\u672A\u6CE8\u5165\uFF09");
      return;
    }
    const address = String(draft.url || "").trim();
    const timeout = timeoutMs > 0 ? timeoutMs : 3e4;
    let dubboArgs = null;
    let grpcMessage = null;
    let call;
    if (grpcMode) {
      const raw = String(draft.rpcMessage || "").trim();
      if (raw !== "") {
        try {
          grpcMessage = JSON.parse(raw);
        } catch (err) {
          fail("Message JSON \u89E3\u6790\u5931\u8D25\uFF1A" + (err && err.message ? err.message : String(err)));
          return;
        }
      } else {
        grpcMessage = {};
      }
      call = face.invoke({
        address,
        proto: draft.rpcProto || "",
        service: draft.rpcService || "",
        method: draft.rpcMethod || "",
        message: grpcMessage,
        metadata: rowsToObject(draft.headers),
        timeoutMs: timeout
      });
    } else {
      dubboArgs = parseJsonArray(draft.rpcArgs);
      if (dubboArgs === null) {
        fail('Args JSON \u89E3\u6790\u5931\u8D25\uFF1A\u9700\u8981 JSON \u6570\u7EC4\uFF0C\u5982 [1, "a", {"k":"v"}]');
        return;
      }
      call = face.invoke({
        address,
        interface: draft.rpcInterface || "",
        version: draft.rpcVersion || "",
        group: draft.rpcGroup || "",
        method: draft.rpcMethod || "",
        parameterTypes: String(draft.rpcParamTypes || "").split(",").map((s) => s.trim()).filter(Boolean),
        args: dubboArgs,
        generic: draft.rpcGeneric !== false,
        attachments: rowsToObject(draft.headers),
        timeoutMs: timeout
      });
    }
    setSending(true);
    setResp(null);
    Promise.resolve().then(() => call).then((result) => {
      if (cancelled.cancelled) return;
      if (result && result.ok === false) {
        setResp({
          status: 0,
          statusText: "",
          headers: {},
          body: "",
          bodySize: 0,
          timeMs: 0,
          error: { message: result.error && result.error.message || "\u8C03\u7528\u5931\u8D25" }
        });
        return;
      }
      const data = result && typeof result === "object" ? result : {};
      setResp(grpcMode ? {
        // status 胶囊吃 gRPC 的 statusCode；trailers 进 Headers 页签
        status: Number(data.statusCode) || 0,
        statusText: "gRPC",
        headers: data.trailers && typeof data.trailers === "object" ? data.trailers : {},
        body: prettyJson(data.message),
        bodySize: 0,
        timeMs: data.timeMs == null ? 0 : data.timeMs
      } : {
        status: Number(data.status) || 200,
        statusText: "Dubbo",
        headers: {},
        body: data.value == null ? "" : prettyJson(JSON.stringify(data.value)),
        bodySize: 0,
        timeMs: data.timeMs == null ? 0 : data.timeMs
      });
      setError("");
    }).catch((err) => {
      if (cancelled.cancelled) return;
      fail(errText4(err));
    }).finally(() => {
      if (!cancelled.cancelled) setSending(false);
    });
  };
  const patchProj = (field, value) => setProjSettings((prev) => ({ ...prev, [field]: value }));
  const patchProjAuth = (field, value) => setProjSettings((prev) => ({ ...prev, globalAuth: { ...prev.globalAuth, [field]: value } }));
  const patchProjParams = (group, rows) => setProjSettings((prev) => ({ ...prev, globalParams: { ...prev.globalParams, [group]: rows } }));
  const saveProjSettings = () => {
    const storage = apiRef && apiRef.storage;
    const pid = project && project.id;
    if (!storage || typeof storage.saveProjectSettings !== "function" || !pid) {
      setProjSaveHint("\u4FDD\u5B58\u5931\u8D25\uFF1Astorage.saveProjectSettings \u4E0D\u53EF\u7528");
      setProjSaveBad(true);
      return;
    }
    const name = String(projSettings.name || "").trim();
    if (!name) {
      setProjSaveHint("\u9879\u76EE\u540D\u4E0D\u80FD\u4E3A\u7A7A");
      setProjSaveBad(true);
      return;
    }
    const payload = {
      name,
      description: projSettings.description,
      globalParams: projSettings.globalParams,
      globalAuth: projSettings.globalAuth,
      preScript: projSettings.preScript,
      postScript: projSettings.postScript
    };
    setProjSaveHint("");
    Promise.resolve().then(async () => {
      if (typeof storage.renameProject === "function") await storage.renameProject(pid, name);
      return storage.saveProjectSettings(pid, payload);
    }).then((savedSettings) => {
      setProject((prev) => ({
        ...prev,
        name,
        description: projSettings.description,
        settings: { ...prev.settings || {}, ...savedSettings || payload }
      }));
      setProjSaveHint("\u5DF2\u4FDD\u5B58\u9879\u76EE\u8BBE\u7F6E");
      setProjSaveBad(false);
    }).catch((err) => {
      setProjSaveHint("\u4FDD\u5B58\u5931\u8D25\uFF1A" + errText4(err));
      setProjSaveBad(true);
    });
  };
  const wsConnect = () => {
    const wsApi = apiRef && apiRef.ws;
    if (!wsApi || typeof wsApi.open !== "function") {
      setWsState((prev) => ({ ...prev, status: "unavailable", error: { kind: "unavailable", message: "api.ws \u4E0D\u53EF\u7528" } }));
      return;
    }
    const payload = buildWsPayload(draft, finalUrl, {
      globals: project && project.globals ? project.globals.variables || [] : [],
      environment: env && Array.isArray(env.variables) ? env.variables : [],
      local: []
    });
    wsIndexRef.current = 0;
    setWsState({ id: "", status: "connecting", messages: [], error: null });
    wsApi.open({ ...payload, timeoutMs: timeoutMs > 0 ? timeoutMs : 3e4 }).then((result) => {
      const messages = Array.isArray(result && result.messages) ? result.messages : [];
      wsIndexRef.current = messages.length;
      setWsState({
        id: result && result.id || "",
        url: result && result.url || "",
        status: result && result.status || "closed",
        messages,
        error: result && result.error || null
      });
    }).catch((err) => setWsState({ id: "", url: "", status: "error", messages: [], error: { kind: "client", message: err && err.message ? err.message : String(err) } }));
  };
  const wsDisconnect = () => {
    const wsApi = apiRef && apiRef.ws;
    if (!wsApi || typeof wsApi.close !== "function" || !wsState.id) return;
    wsApi.close({ id: wsState.id }).then(() => setWsState((prev) => ({ ...prev, status: "closed" }))).catch(() => setWsState((prev) => ({ ...prev, status: "closed" })));
  };
  const wsSend = () => {
    const wsApi = apiRef && apiRef.ws;
    if (!wsApi || typeof wsApi.send !== "function" || !wsState.id) return;
    const text = String(wsInput);
    wsApi.send({ id: wsState.id, message: text }).then((result) => {
      if (result && result.ok === false) {
        setWsState((prev) => ({ ...prev, error: result.error || { kind: "client", message: "\u53D1\u9001\u5931\u8D25" } }));
        return;
      }
      setWsState((prev) => ({ ...prev, status: result && result.status || prev.status, messages: [...prev.messages, { direction: "out", at: (/* @__PURE__ */ new Date()).toISOString(), data: text, binary: false }] }));
      setWsInput("");
      pollWsMessages();
    }).catch((err) => setWsState((prev) => ({ ...prev, error: { kind: "client", message: err && err.message ? err.message : String(err) } })));
  };
  const dbPatch = (field, value) => setDbConfig((prev) => ({ ...prev, [field]: value }));
  const dbTest = () => {
    const dbApi = apiRef && apiRef.db;
    if (!dbApi || typeof dbApi.test !== "function") {
      setDbHint("api.db \u4E0D\u53EF\u7528\uFF08\u6865\u964D\u7EA7\uFF09");
      return;
    }
    setDbBusy(true);
    setDbHint("");
    dbApi.test({ connection: dbConfig }).then((result) => {
      if (result && result.ok) setDbHint("\u8FDE\u63A5\u6210\u529F\uFF08" + result.driver + "\uFF09");
      else setDbHint("\u8FDE\u63A5\u5931\u8D25\uFF1A" + (result && result.error && result.error.message || "\u672A\u77E5\u9519\u8BEF"));
    }).catch((err) => setDbHint("\u8FDE\u63A5\u5931\u8D25\uFF1A" + (err && err.message ? err.message : String(err)))).finally(() => setDbBusy(false));
  };
  const dbRun = () => {
    const dbApi = apiRef && apiRef.db;
    if (!dbApi || typeof dbApi.query !== "function") {
      setDbHint("api.db \u4E0D\u53EF\u7528\uFF08\u6865\u964D\u7EA7\uFF09");
      return;
    }
    setDbBusy(true);
    setDbHint("");
    dbApi.query({ connection: dbConfig, sql: dbSql }).then((result) => {
      setDbResult(result);
    }).catch((err) => {
      setDbResult(null);
      setDbHint("\u6267\u884C\u5931\u8D25\uFF1A" + (err && err.message ? err.message : String(err)));
    }).finally(() => setDbBusy(false));
  };
  const dbSave = () => {
    const storage = apiRef && apiRef.storage;
    if (!storage || typeof storage.saveProjectSettings !== "function" || !project || !project.id) {
      setDbHint("\u4FDD\u5B58\u5931\u8D25\uFF1Astorage.saveProjectSettings \u4E0D\u53EF\u7528");
      return;
    }
    const name = (dbConfig.type === "sqlite" ? dbConfig.path : dbConfig.type === "mongodb" ? dbConfig.url || dbConfig.host : dbConfig.host) || dbConfig.type;
    const next = [...dbConnections.filter((c) => c && c.name !== name), { ...dbConfig, name }];
    storage.saveProjectSettings(project.id, { dbConnections: next }).then(() => setProject((prev) => ({ ...prev, settings: { ...prev.settings || {}, dbConnections: next } }))).then(() => setDbHint("\u5DF2\u4FDD\u5B58\u8FDE\u63A5\uFF1A" + name)).catch((err) => setDbHint("\u4FDD\u5B58\u5931\u8D25\uFF1A" + (err && err.message ? err.message : String(err))));
  };
  const dbLoad = (name) => {
    const hit = dbConnections.find((c) => c && c.name === name);
    if (!hit) return;
    setDbConfig({ type: "sqlite", path: "", url: "", host: "", port: "", user: "", password: "", database: "", ssl: false, ...hit });
    setDbHint("\u5DF2\u8F7D\u5165\u8FDE\u63A5\uFF1A" + name);
  };
  const dbDelete = (name) => {
    const storage = apiRef && apiRef.storage;
    if (!storage || typeof storage.saveProjectSettings !== "function" || !project || !project.id) return;
    const next = dbConnections.filter((c) => c && c.name !== name);
    storage.saveProjectSettings(project.id, { dbConnections: next }).then(() => setProject((prev) => ({ ...prev, settings: { ...prev.settings || {}, dbConnections: next } }))).catch(() => {
    });
  };
  const wsPanel = /* @__PURE__ */ (0, import_react.createElement)("section", { className: "pp-pane pp-debug-response", "data-ws": "1" }, /* @__PURE__ */ (0, import_react.createElement)("div", { className: "pp-group-head" }, /* @__PURE__ */ (0, import_react.createElement)("span", { className: "pp-group-title" }, "\u6D88\u606F\u65E5\u5FD7"), /* @__PURE__ */ (0, import_react.createElement)("span", { className: "pp-pill " + (wsState.status === "open" ? "pp-pill-ok" : wsState.status === "connecting" ? "pp-pill-warn" : "") }, wsState.status === "idle" ? "\u672A\u8FDE\u63A5" : wsState.status === "connecting" ? "\u8FDE\u63A5\u4E2D" : wsState.status === "open" ? "\u5DF2\u8FDE\u63A5" : wsState.status === "closed" ? "\u5DF2\u65AD\u5F00" : wsState.status), /* @__PURE__ */ (0, import_react.createElement)("button", { className: "pp-btn pp-btn-link", onClick: pollWsMessages, disabled: !wsState.id }, "\u5237\u65B0")), wsState.error ? /* @__PURE__ */ (0, import_react.createElement)("p", { className: "pp-note pp-note-bad" }, wsState.error.message) : null, wsState.url ? /* @__PURE__ */ (0, import_react.createElement)("p", { className: "pp-meta pp-ellipsis", title: wsState.url }, wsState.url) : null, wsState.messages.length === 0 ? /* @__PURE__ */ (0, import_react.createElement)(EmptyState, { title: "\u6682\u65E0\u6D88\u606F", hint: "\u8FDE\u63A5\u5EFA\u7ACB\u540E\uFF0C\u6536\u53D1\u7684\u6D88\u606F\u4F1A\u6309\u65F6\u95F4\u987A\u5E8F\u663E\u793A\u5728\u8FD9\u91CC\u3002" }) : /* @__PURE__ */ (0, import_react.createElement)("div", { className: "pp-pre", style: { maxHeight: 360, overflowY: "auto" } }, wsState.messages.map((m, i) => /* @__PURE__ */ (0, import_react.createElement)("div", { key: i, className: "pp-form-row", style: { alignItems: "baseline" } }, /* @__PURE__ */ (0, import_react.createElement)("span", { className: "pp-meta" }, wsTime(m.at), " ", WS_DIR_LABEL[m.direction] || "\xB7"), /* @__PURE__ */ (0, import_react.createElement)("span", { className: "pp-mono", style: { whiteSpace: "pre-wrap", wordBreak: "break-all" } }, m.event ? String(m.event) + (m.code != null ? ` (${m.code}${m.reason ? " " + m.reason : ""})` : "") : (m.binary ? "[\u4E8C\u8FDB\u5236 base64] " : "") + String(m.data == null ? "" : m.data))))));
  const responsePanel = /* @__PURE__ */ (0, import_react.createElement)("section", { className: "pp-pane pp-debug-response" }, /* @__PURE__ */ (0, import_react.createElement)(ResponsePanel, { resp, sending, onCancel: cancel }));
  const tabBody = /* @__PURE__ */ (0, import_react.createElement)("div", { className: "pp-debug-tabbody" }, tab === "params" ? (
    // Params 页：两个小节（Path 参数 / Query 参数，14px 无竖线），
    // 各自下面跟一个表格外框；外层 .pp-tab-pane 与其余 7 个页签共用内边距。
    /* @__PURE__ */ (0, import_react.createElement)("div", { className: "pp-tab-pane" }, /* @__PURE__ */ (0, import_react.createElement)("div", { className: "pp-subtitle" }, "Path \u53C2\u6570"), /* @__PURE__ */ (0, import_react.createElement)("div", { className: "pp-table-wrap" }, /* @__PURE__ */ (0, import_react.createElement)(ParamTable, { rows: draft.pathParams, onChange: (rows) => patch("pathParams", rows), emptyText: "\u65E0 Path \u53C2\u6570" })), /* @__PURE__ */ (0, import_react.createElement)("div", { className: "pp-subtitle" }, "Query \u53C2\u6570"), /* @__PURE__ */ (0, import_react.createElement)("div", { className: "pp-table-wrap" }, /* @__PURE__ */ (0, import_react.createElement)(ParamTable, { rows: draft.params, onChange: (rows) => patch("params", rows), emptyText: "\u65E0 Query \u53C2\u6570" })))
  ) : null, tab === "body" ? (
    // Body 页签没有小节标题：直接是类型行 + 内容区，
    // 两者都由 BodyEditor 自己渲染（.pp-body-head / .pp-body-content）。
    /* @__PURE__ */ (0, import_react.createElement)("div", { className: "pp-tab-pane" }, /* @__PURE__ */ (0, import_react.createElement)(BodyEditor, { value: draft.body, onChange: (next) => patch("body", next) }))
  ) : null, tab === "headers" ? (
    // Headers 页：表格上方一行表头（1px 下边框），「+ 常用请求头」就收在这行里。
    /* @__PURE__ */ (0, import_react.createElement)("div", { className: "pp-tab-pane" }, /* @__PURE__ */ (0, import_react.createElement)("div", { className: "pp-table-head" }, /* @__PURE__ */ (0, import_react.createElement)("span", null, "\u8BF7\u6C42\u5934"), /* @__PURE__ */ (0, import_react.createElement)("button", { className: "pp-btn pp-btn-link", onClick: addCommonHeaders, title: "\u8FFD\u52A0 3 \u6761\u5E38\u7528\u8BF7\u6C42\u5934" }, "+ \u5E38\u7528\u8BF7\u6C42\u5934")), /* @__PURE__ */ (0, import_react.createElement)("div", { className: "pp-table-wrap" }, /* @__PURE__ */ (0, import_react.createElement)(
      ParamTable,
      {
        rows: draft.headers,
        onChange: (rows) => patch("headers", rows),
        suggest: filterHeaders,
        emptyText: "\u65E0\u8BF7\u6C42\u5934"
      }
    )))
  ) : null, tab === "cookies" ? /* @__PURE__ */ (0, import_react.createElement)("div", { className: "pp-tab-pane" }, /* @__PURE__ */ (0, import_react.createElement)("div", { className: "pp-subtitle" }, "Cookies"), /* @__PURE__ */ (0, import_react.createElement)("div", { className: "pp-table-wrap" }, /* @__PURE__ */ (0, import_react.createElement)(ParamTable, { rows: draft.cookies, onChange: (rows) => patch("cookies", rows), emptyText: "\u65E0 Cookies" }))) : null, tab === "auth" ? (
    // Auth 认证页：「认证类型」小节标题（无竖线）→ 类型行 → 虚线分隔 →
    // 按类型渲染的字段行，字段之间也用虚线分隔；无认证时给居中空态。
    /* @__PURE__ */ (0, import_react.createElement)("div", { className: "pp-tab-pane" }, /* @__PURE__ */ (0, import_react.createElement)("div", { className: "pp-subtitle" }, "\u8BA4\u8BC1\u7C7B\u578B"), /* @__PURE__ */ (0, import_react.createElement)("div", { className: "pp-form-row" }, /* @__PURE__ */ (0, import_react.createElement)("label", { className: "pp-form-label" }, "\u7C7B\u578B"), /* @__PURE__ */ (0, import_react.createElement)("select", { className: "pp-select", value: draft.auth.type, onChange: (e) => patchAuth("type", e.target.value) }, AUTH_TYPES.map((t) => /* @__PURE__ */ (0, import_react.createElement)("option", { key: t, value: t }, AUTH_LABEL2[t] || t)))), draft.auth.type === "none" ? /* @__PURE__ */ (0, import_react.createElement)("div", { className: "pp-request-none" }, "\u65E0\u9700\u8BA4\u8BC1") : /* @__PURE__ */ (0, import_react.createElement)("div", null, /* @__PURE__ */ (0, import_react.createElement)("div", { className: "pp-dashline" }), draft.auth.type === "bearer" ? /* @__PURE__ */ (0, import_react.createElement)("div", { className: "pp-form-row" }, /* @__PURE__ */ (0, import_react.createElement)("label", { className: "pp-form-label" }, "Token"), /* @__PURE__ */ (0, import_react.createElement)(
      "input",
      {
        className: "pp-input pp-input-mono",
        style: { flex: 1 },
        value: draft.auth.token,
        onChange: (e) => patchAuth("token", e.target.value)
      }
    )) : null, draft.auth.type === "basic" ? /* @__PURE__ */ (0, import_react.createElement)("div", null, /* @__PURE__ */ (0, import_react.createElement)("div", { className: "pp-form-row" }, /* @__PURE__ */ (0, import_react.createElement)("label", { className: "pp-form-label" }, "\u7528\u6237\u540D"), /* @__PURE__ */ (0, import_react.createElement)(
      "input",
      {
        className: "pp-input pp-input-mono",
        style: { flex: 1 },
        value: draft.auth.username,
        onChange: (e) => patchAuth("username", e.target.value)
      }
    )), /* @__PURE__ */ (0, import_react.createElement)("div", { className: "pp-dashline" }), /* @__PURE__ */ (0, import_react.createElement)("div", { className: "pp-form-row" }, /* @__PURE__ */ (0, import_react.createElement)("label", { className: "pp-form-label" }, "\u5BC6\u7801"), /* @__PURE__ */ (0, import_react.createElement)(
      "input",
      {
        className: "pp-input pp-input-mono",
        style: { flex: 1 },
        value: draft.auth.password,
        onChange: (e) => patchAuth("password", e.target.value)
      }
    ))) : null, draft.auth.type === "apikey" ? /* @__PURE__ */ (0, import_react.createElement)("div", null, /* @__PURE__ */ (0, import_react.createElement)("div", { className: "pp-form-row" }, /* @__PURE__ */ (0, import_react.createElement)("label", { className: "pp-form-label" }, "Key"), /* @__PURE__ */ (0, import_react.createElement)(
      "input",
      {
        className: "pp-input pp-input-mono",
        style: { flex: 1 },
        value: draft.auth.key,
        onChange: (e) => patchAuth("key", e.target.value)
      }
    )), /* @__PURE__ */ (0, import_react.createElement)("div", { className: "pp-dashline" }), /* @__PURE__ */ (0, import_react.createElement)("div", { className: "pp-form-row" }, /* @__PURE__ */ (0, import_react.createElement)("label", { className: "pp-form-label" }, "Value"), /* @__PURE__ */ (0, import_react.createElement)(
      "input",
      {
        className: "pp-input pp-input-mono",
        style: { flex: 1 },
        value: draft.auth.value,
        onChange: (e) => patchAuth("value", e.target.value)
      }
    )), /* @__PURE__ */ (0, import_react.createElement)("div", { className: "pp-dashline" }), /* @__PURE__ */ (0, import_react.createElement)("div", { className: "pp-form-row" }, /* @__PURE__ */ (0, import_react.createElement)("label", { className: "pp-form-label" }, "\u4F4D\u7F6E"), /* @__PURE__ */ (0, import_react.createElement)("select", { className: "pp-select", value: draft.auth.addTo, onChange: (e) => patchAuth("addTo", e.target.value) }, /* @__PURE__ */ (0, import_react.createElement)("option", { value: "header" }, "header"), /* @__PURE__ */ (0, import_react.createElement)("option", { value: "query" }, "query")))) : null))
  ) : null, tab === "pre" ? /* @__PURE__ */ (0, import_react.createElement)("div", { className: "pp-tab-pane" }, /* @__PURE__ */ (0, import_react.createElement)(
    ScriptPanel,
    {
      showExtractors: false,
      showPost: false,
      value: { preScript: draft.preScript, postScript: "", assertions: [], waitMs: draft.waitMs },
      onChange: (next) => setDraft((prev) => ({ ...prev, preScript: next.preScript, waitMs: next.waitMs }))
    }
  )) : null, tab === "post" ? /* @__PURE__ */ (0, import_react.createElement)("div", { className: "pp-tab-pane" }, /* @__PURE__ */ (0, import_react.createElement)(
    ScriptPanel,
    {
      showPre: false,
      value: { preScript: "", postScript: draft.postScript, assertions: draft.assertions, extractors: draft.extractors, waitMs: 0 },
      onChange: (next) => setDraft((prev) => ({
        ...prev,
        postScript: next.postScript,
        assertions: next.assertions,
        extractors: next.extractors || []
      }))
    }
  )) : null, tab === "script" ? /* @__PURE__ */ (0, import_react.createElement)("div", { className: "pp-tab-pane" }, /* @__PURE__ */ (0, import_react.createElement)(
    ScriptPanel,
    {
      value: { preScript: draft.preScript, postScript: draft.postScript, assertions: draft.assertions, waitMs: draft.waitMs },
      onChange: (next) => setDraft((prev) => ({ ...prev, ...next }))
    }
  )) : null, tab === "settings" ? /* @__PURE__ */ (0, import_react.createElement)("div", { className: "pp-tab-pane" }, /* @__PURE__ */ (0, import_react.createElement)("div", { className: "pp-group-title" }, "\u53D1\u9001\u8BBE\u7F6E"), /* @__PURE__ */ (0, import_react.createElement)("div", { className: "pp-form-row" }, /* @__PURE__ */ (0, import_react.createElement)("label", { className: "pp-form-label" }, "\u8D85\u65F6 (ms)"), /* @__PURE__ */ (0, import_react.createElement)(
    "input",
    {
      className: "pp-input pp-input-sm",
      style: { flex: 1, maxWidth: 160 },
      value: String(timeoutMs),
      onChange: (e) => setTimeoutMs(Number(e.target.value.replace(/[^0-9]/g, "")) || 0)
    }
  )), /* @__PURE__ */ (0, import_react.createElement)("div", { className: "pp-form-row" }, /* @__PURE__ */ (0, import_react.createElement)("label", { className: "pp-form-label" }, "\u7B49\u5F85 (ms)"), /* @__PURE__ */ (0, import_react.createElement)(
    "input",
    {
      className: "pp-input pp-input-sm",
      style: { flex: 1, maxWidth: 160 },
      value: String(draft.waitMs || 0),
      onChange: (e) => patch("waitMs", Number(e.target.value.replace(/[^0-9]/g, "")) || 0)
    }
  )), /* @__PURE__ */ (0, import_react.createElement)("div", { className: "pp-dashline" }), /* @__PURE__ */ (0, import_react.createElement)("div", { className: "pp-group-title" }, "\u8BF7\u6C42\u6982\u89C8"), /* @__PURE__ */ (0, import_react.createElement)("div", { className: "pp-table-wrap" }, /* @__PURE__ */ (0, import_react.createElement)("table", { className: "pp-table" }, /* @__PURE__ */ (0, import_react.createElement)("tbody", null, /* @__PURE__ */ (0, import_react.createElement)("tr", null, /* @__PURE__ */ (0, import_react.createElement)("td", { className: "pp-meta" }, "\u65B9\u6CD5"), /* @__PURE__ */ (0, import_react.createElement)("td", null, /* @__PURE__ */ (0, import_react.createElement)("span", { className: "pp-method", "data-method": draft.method }, draft.method))), /* @__PURE__ */ (0, import_react.createElement)("tr", null, /* @__PURE__ */ (0, import_react.createElement)("td", { className: "pp-meta" }, "\u5B8C\u6574 URL"), /* @__PURE__ */ (0, import_react.createElement)("td", { className: "pp-mono pp-ellipsis" }, finalUrl || "\uFF08\u672A\u586B\u5199\uFF09")), /* @__PURE__ */ (0, import_react.createElement)("tr", null, /* @__PURE__ */ (0, import_react.createElement)("td", { className: "pp-meta" }, "\u73AF\u5883"), /* @__PURE__ */ (0, import_react.createElement)("td", null, env ? env.name : "\uFF08\u65E0\u73AF\u5883\uFF09")), /* @__PURE__ */ (0, import_react.createElement)("tr", null, /* @__PURE__ */ (0, import_react.createElement)("td", { className: "pp-meta" }, "\u53D8\u91CF"), /* @__PURE__ */ (0, import_react.createElement)("td", null, varRefs.length ? varRefs.join("\u3001") + (missingVars.length ? "\uFF08\u672A\u5B9A\u4E49\uFF1A" + missingVars.join("\u3001") + "\uFF09" : "\uFF08\u5747\u5DF2\u5B9A\u4E49\uFF09") : "\u65E0")), /* @__PURE__ */ (0, import_react.createElement)("tr", null, /* @__PURE__ */ (0, import_react.createElement)("td", { className: "pp-meta" }, "\u5DF2\u542F\u7528\u53C2\u6570"), /* @__PURE__ */ (0, import_react.createElement)("td", null, (draft.params || []).filter((p) => p && p.enabled !== false && p.key).length, " \u4E2A Query /", " ", (draft.pathParams || []).filter((p) => p && p.enabled !== false && p.key).length, " \u4E2A Path")), /* @__PURE__ */ (0, import_react.createElement)("tr", null, /* @__PURE__ */ (0, import_react.createElement)("td", { className: "pp-meta" }, "\u5DF2\u542F\u7528\u8BF7\u6C42\u5934"), /* @__PURE__ */ (0, import_react.createElement)("td", null, (draft.headers || []).filter((h) => h && h.enabled !== false && h.key).length, " \u4E2A")))))) : null, tab === "db" ? /* @__PURE__ */ (0, import_react.createElement)("div", { className: "pp-tab-pane" }, /* @__PURE__ */ (0, import_react.createElement)("div", null, /* @__PURE__ */ (0, import_react.createElement)("div", { className: "pp-group-head" }, /* @__PURE__ */ (0, import_react.createElement)("span", { className: "pp-group-title" }, "\u6570\u636E\u5E93\u8FDE\u63A5"), /* @__PURE__ */ (0, import_react.createElement)("button", { className: "pp-btn pp-btn-link", onClick: dbTest, disabled: dbBusy }, "\u6D4B\u8BD5\u8FDE\u63A5")), /* @__PURE__ */ (0, import_react.createElement)("div", { className: "pp-form-row" }, /* @__PURE__ */ (0, import_react.createElement)("label", { className: "pp-form-label" }, "\u9A71\u52A8"), /* @__PURE__ */ (0, import_react.createElement)("select", { className: "pp-select", value: dbConfig.type, onChange: (e) => dbPatch("type", e.target.value) }, DB_TYPES.map((t) => /* @__PURE__ */ (0, import_react.createElement)("option", { key: t.id, value: t.id }, t.label)))), dbConfig.type === "sqlite" ? /* @__PURE__ */ (0, import_react.createElement)("div", { className: "pp-form-row" }, /* @__PURE__ */ (0, import_react.createElement)("label", { className: "pp-form-label" }, "\u6587\u4EF6\u8DEF\u5F84"), /* @__PURE__ */ (0, import_react.createElement)(
    "input",
    {
      className: "pp-input pp-input-mono",
      style: { flex: 1 },
      value: dbConfig.path,
      placeholder: "/path/to/data.db \u6216 :memory:",
      onChange: (e) => dbPatch("path", e.target.value)
    }
  )) : dbConfig.type === "mongodb" ? /* @__PURE__ */ (0, import_react.createElement)("div", null, /* @__PURE__ */ (0, import_react.createElement)("div", { className: "pp-form-row" }, /* @__PURE__ */ (0, import_react.createElement)("label", { className: "pp-form-label" }, "\u8FDE\u63A5 URL"), /* @__PURE__ */ (0, import_react.createElement)(
    "input",
    {
      className: "pp-input pp-input-mono",
      style: { flex: 1 },
      value: dbConfig.url,
      "aria-label": "MongoDB URL",
      placeholder: "mongodb://user:pass@127.0.0.1:27017\uFF08\u586B\u4E86 URL \u5219\u5FFD\u7565\u4E0B\u65B9\u4E3B\u673A/\u7AEF\u53E3\uFF09",
      onChange: (e) => dbPatch("url", e.target.value)
    }
  )), /* @__PURE__ */ (0, import_react.createElement)("div", { className: "pp-form-row" }, /* @__PURE__ */ (0, import_react.createElement)("label", { className: "pp-form-label" }, "\u4E3B\u673A"), /* @__PURE__ */ (0, import_react.createElement)("input", { className: "pp-input pp-input-mono", style: { flex: 1 }, value: dbConfig.host, onChange: (e) => dbPatch("host", e.target.value) })), /* @__PURE__ */ (0, import_react.createElement)("div", { className: "pp-form-row" }, /* @__PURE__ */ (0, import_react.createElement)("label", { className: "pp-form-label" }, "\u7AEF\u53E3"), /* @__PURE__ */ (0, import_react.createElement)(
    "input",
    {
      className: "pp-input pp-input-sm",
      style: { flex: 1, maxWidth: 120 },
      value: dbConfig.port,
      placeholder: "27017\uFF08\u9ED8\u8BA4\uFF09",
      onChange: (e) => dbPatch("port", e.target.value)
    }
  )), /* @__PURE__ */ (0, import_react.createElement)("div", { className: "pp-form-row" }, /* @__PURE__ */ (0, import_react.createElement)("label", { className: "pp-form-label" }, "\u7528\u6237\u540D"), /* @__PURE__ */ (0, import_react.createElement)("input", { className: "pp-input", style: { flex: 1 }, value: dbConfig.user, onChange: (e) => dbPatch("user", e.target.value) })), /* @__PURE__ */ (0, import_react.createElement)("div", { className: "pp-form-row" }, /* @__PURE__ */ (0, import_react.createElement)("label", { className: "pp-form-label" }, "\u5BC6\u7801"), /* @__PURE__ */ (0, import_react.createElement)("input", { className: "pp-input", type: "password", style: { flex: 1 }, value: dbConfig.password, onChange: (e) => dbPatch("password", e.target.value) })), /* @__PURE__ */ (0, import_react.createElement)("div", { className: "pp-form-row" }, /* @__PURE__ */ (0, import_react.createElement)("label", { className: "pp-form-label" }, "\u6570\u636E\u5E93"), /* @__PURE__ */ (0, import_react.createElement)("input", { className: "pp-input", style: { flex: 1 }, value: dbConfig.database, onChange: (e) => dbPatch("database", e.target.value) })), /* @__PURE__ */ (0, import_react.createElement)("p", { className: "pp-meta" }, "MongoDB \u6267\u884C\u7684\u662F\u547D\u4EE4\u6587\u6863\uFF1A\u4E0B\u65B9\u8F93\u5165 JSON\uFF0C\u5982 ", '{"find":"users","filter":{},"limit":10}')) : /* @__PURE__ */ (0, import_react.createElement)("div", null, /* @__PURE__ */ (0, import_react.createElement)("div", { className: "pp-form-row" }, /* @__PURE__ */ (0, import_react.createElement)("label", { className: "pp-form-label" }, "\u4E3B\u673A"), /* @__PURE__ */ (0, import_react.createElement)("input", { className: "pp-input pp-input-mono", style: { flex: 1 }, value: dbConfig.host, onChange: (e) => dbPatch("host", e.target.value) })), /* @__PURE__ */ (0, import_react.createElement)("div", { className: "pp-form-row" }, /* @__PURE__ */ (0, import_react.createElement)("label", { className: "pp-form-label" }, "\u7AEF\u53E3"), /* @__PURE__ */ (0, import_react.createElement)(
    "input",
    {
      className: "pp-input pp-input-sm",
      style: { flex: 1, maxWidth: 120 },
      value: dbConfig.port,
      placeholder: DB_DEFAULT_PORT[dbConfig.type] || "",
      onChange: (e) => dbPatch("port", e.target.value)
    }
  )), /* @__PURE__ */ (0, import_react.createElement)("div", { className: "pp-form-row" }, /* @__PURE__ */ (0, import_react.createElement)("label", { className: "pp-form-label" }, "\u7528\u6237\u540D"), /* @__PURE__ */ (0, import_react.createElement)("input", { className: "pp-input", style: { flex: 1 }, value: dbConfig.user, onChange: (e) => dbPatch("user", e.target.value) })), /* @__PURE__ */ (0, import_react.createElement)("div", { className: "pp-form-row" }, /* @__PURE__ */ (0, import_react.createElement)("label", { className: "pp-form-label" }, "\u5BC6\u7801"), /* @__PURE__ */ (0, import_react.createElement)("input", { className: "pp-input", type: "password", style: { flex: 1 }, value: dbConfig.password, onChange: (e) => dbPatch("password", e.target.value) })), /* @__PURE__ */ (0, import_react.createElement)("div", { className: "pp-form-row" }, /* @__PURE__ */ (0, import_react.createElement)("label", { className: "pp-form-label" }, dbConfig.type === "oracle" ? "\u670D\u52A1\u540D\uFF08ServiceName\uFF09" : "\u6570\u636E\u5E93"), /* @__PURE__ */ (0, import_react.createElement)("input", { className: "pp-input", style: { flex: 1 }, value: dbConfig.database, onChange: (e) => dbPatch("database", e.target.value) })), DB_SSL_TYPES.includes(dbConfig.type) ? /* @__PURE__ */ (0, import_react.createElement)("div", { className: "pp-form-row" }, /* @__PURE__ */ (0, import_react.createElement)("label", { className: "pp-form-label" }, "SSL"), /* @__PURE__ */ (0, import_react.createElement)("input", { type: "checkbox", checked: Boolean(dbConfig.ssl), onChange: (e) => dbPatch("ssl", e.target.checked), "aria-label": "SSL" }), /* @__PURE__ */ (0, import_react.createElement)("span", { className: "pp-meta" }, "\u53EF\u9009\uFF1A\u542F\u7528 TLS \u8FDE\u63A5\uFF08\u670D\u52A1\u7AEF\u9700\u652F\u6301\uFF09")) : null, dbConfig.type === "mongodb" || dbConfig.type === "redis" ? /* @__PURE__ */ (0, import_react.createElement)("p", { className: "pp-meta" }, dbConfig.type === "redis" ? "Redis \u6267\u884C\u5355\u6761\u547D\u4EE4\uFF1A\u5982 GET mykey / HGETALL myhash" : null) : null), dbConnections.length > 0 ? /* @__PURE__ */ (0, import_react.createElement)("div", { className: "pp-form-row" }, /* @__PURE__ */ (0, import_react.createElement)("label", { className: "pp-form-label" }, "\u5DF2\u5B58\u8FDE\u63A5"), /* @__PURE__ */ (0, import_react.createElement)("select", { className: "pp-select", value: "", onChange: (e) => dbLoad(e.target.value) }, /* @__PURE__ */ (0, import_react.createElement)("option", { value: "" }, "\u9009\u62E9\u5DF2\u4FDD\u5B58\u7684\u8FDE\u63A5\u2026"), dbConnections.map((c) => /* @__PURE__ */ (0, import_react.createElement)("option", { key: c.name, value: c.name }, c.name))), /* @__PURE__ */ (0, import_react.createElement)("button", { className: "pp-btn pp-btn-link", onClick: () => dbSave() }, "\u4FDD\u5B58\u5F53\u524D"), dbConnections.map((c) => /* @__PURE__ */ (0, import_react.createElement)("button", { key: c.name, className: "pp-btn pp-btn-link", onClick: () => dbDelete(c.name), title: "\u5220\u9664\u8BE5\u8FDE\u63A5" }, "\u2715 ", c.name))) : /* @__PURE__ */ (0, import_react.createElement)("div", { className: "pp-form-row" }, /* @__PURE__ */ (0, import_react.createElement)("label", { className: "pp-form-label" }), /* @__PURE__ */ (0, import_react.createElement)("button", { className: "pp-btn pp-btn-link", onClick: dbSave }, "\u4FDD\u5B58\u8FDE\u63A5\u5230\u9879\u76EE")), /* @__PURE__ */ (0, import_react.createElement)("div", { className: "pp-group-head" }, /* @__PURE__ */ (0, import_react.createElement)("span", { className: "pp-group-title" }, "SQL \u6267\u884C"), /* @__PURE__ */ (0, import_react.createElement)("button", { className: "pp-btn pp-btn-primary", onClick: dbRun, disabled: dbBusy || !String(dbSql || "").trim() }, dbBusy ? "\u6267\u884C\u4E2D\u2026" : "\u6267\u884C")), /* @__PURE__ */ (0, import_react.createElement)(
    "textarea",
    {
      className: "pp-input pp-input-mono",
      style: { width: "100%", minHeight: 72, fontFamily: "var(--font-mono, monospace)" },
      value: dbSql,
      onChange: (e) => setDbSql(e.target.value),
      placeholder: dbConfig.type === "mongodb" ? '{ "find": "users", "filter": {}, "limit": 10 }' : dbConfig.type === "redis" ? "GET mykey" : "SELECT * FROM users LIMIT 10"
    }
  ), dbHint ? /* @__PURE__ */ (0, import_react.createElement)("p", { className: "pp-note " + (dbHint.indexOf("\u8FDE\u63A5\u6210\u529F") === 0 || dbHint.indexOf("\u5DF2\u4FDD\u5B58") === 0 ? "pp-note-ok" : "pp-note-bad") }, dbHint) : null, dbResult && dbResult.output !== void 0 ? /* @__PURE__ */ (0, import_react.createElement)("div", null, /* @__PURE__ */ (0, import_react.createElement)("div", { className: "pp-group-title" }, "\u7ED3\u679C\uFF08", dbResult.driver === "redis" ? "Redis \u547D\u4EE4\u8F93\u51FA" : "MongoDB \u547D\u4EE4\u8F93\u51FA", "\uFF09"), /* @__PURE__ */ (0, import_react.createElement)("pre", { className: "pp-pre pp-pre-scroll" }, prettyJson(typeof dbResult.output === "string" ? dbResult.output : JSON.stringify(dbResult.output)))) : null, dbResult && Array.isArray(dbResult.rows) ? /* @__PURE__ */ (0, import_react.createElement)("div", null, /* @__PURE__ */ (0, import_react.createElement)("div", { className: "pp-group-title" }, "\u7ED3\u679C\uFF08", dbResult.rowCount, " \u884C", dbResult.truncated ? "\uFF0C\u8D85\u8FC7 1000 \u884C\u5DF2\u622A\u65AD" : "", "\uFF09"), /* @__PURE__ */ (0, import_react.createElement)("div", { className: "pp-table-wrap" }, dbResult.rows.length === 0 ? /* @__PURE__ */ (0, import_react.createElement)("p", { className: "pp-meta" }, "\uFF08\u65E0\u8FD4\u56DE\u884C\uFF09") : /* @__PURE__ */ (0, import_react.createElement)("table", { className: "pp-table" }, /* @__PURE__ */ (0, import_react.createElement)("thead", null, /* @__PURE__ */ (0, import_react.createElement)("tr", null, dbResult.columns.map((c) => /* @__PURE__ */ (0, import_react.createElement)("th", { key: c }, c)))), /* @__PURE__ */ (0, import_react.createElement)("tbody", null, dbResult.rows.map((row, i) => /* @__PURE__ */ (0, import_react.createElement)("tr", { key: i }, dbResult.columns.map((c) => /* @__PURE__ */ (0, import_react.createElement)("td", { key: c, className: "pp-mono" }, row && row[c] != null ? String(row[c]) : "")))))))) : null, dbResult && dbResult.changes !== void 0 ? /* @__PURE__ */ (0, import_react.createElement)("p", { className: "pp-note pp-note-ok" }, "\u5DF2\u6267\u884C\uFF1A\u5F71\u54CD ", dbResult.changes, " \u884C", dbResult.lastInsertRowid != null ? "\uFF0ClastInsertRowid=" + dbResult.lastInsertRowid : "") : null)) : null, tab === "projSettings" ? /* @__PURE__ */ (0, import_react.createElement)("div", { className: "pp-tab-pane" }, /* @__PURE__ */ (0, import_react.createElement)("div", { "data-proj-settings": "true" }, /* @__PURE__ */ (0, import_react.createElement)("div", { className: "pp-group-head" }, /* @__PURE__ */ (0, import_react.createElement)("span", { className: "pp-group-title" }, "\u9879\u76EE\u8BBE\u7F6E"), /* @__PURE__ */ (0, import_react.createElement)("button", { className: "pp-btn pp-btn-primary", onClick: saveProjSettings }, "\u4FDD\u5B58\u9879\u76EE\u8BBE\u7F6E")), projSaveHint ? /* @__PURE__ */ (0, import_react.createElement)("p", { className: "pp-note " + (projSaveBad ? "pp-note-bad" : "pp-note-ok"), "data-proj-save-hint": "true" }, projSaveHint) : null, /* @__PURE__ */ (0, import_react.createElement)("div", { className: "pp-tabs pp-sub-tabs" }, PROJ_SUBTABS.map((t) => /* @__PURE__ */ (0, import_react.createElement)("button", { key: t.id, className: "pp-tab", "data-active": projSub === t.id, onClick: () => setProjSub(t.id) }, t.label))), projSub === "basic" ? /* @__PURE__ */ (0, import_react.createElement)("div", null, /* @__PURE__ */ (0, import_react.createElement)("div", { className: "pp-form-row" }, /* @__PURE__ */ (0, import_react.createElement)("label", { className: "pp-form-label" }, "\u9879\u76EE\u540D"), /* @__PURE__ */ (0, import_react.createElement)(
    "input",
    {
      className: "pp-input",
      style: { flex: 1 },
      value: projSettings.name,
      onChange: (e) => patchProj("name", e.target.value),
      "aria-label": "\u9879\u76EE\u540D"
    }
  )), /* @__PURE__ */ (0, import_react.createElement)("div", { className: "pp-form-row" }, /* @__PURE__ */ (0, import_react.createElement)("label", { className: "pp-form-label" }, "\u63CF\u8FF0"), /* @__PURE__ */ (0, import_react.createElement)(
    "input",
    {
      className: "pp-input",
      style: { flex: 1 },
      value: projSettings.description,
      placeholder: "\u9879\u76EE\u63CF\u8FF0\uFF08\u53EF\u9009\uFF09",
      onChange: (e) => patchProj("description", e.target.value),
      "aria-label": "\u9879\u76EE\u63CF\u8FF0"
    }
  )), /* @__PURE__ */ (0, import_react.createElement)("p", { className: "pp-meta" }, "\u4FDD\u5B58\u65F6\u5199 project.name / project.description\uFF08renameProject + saveProjectSettings \u540C\u6B65\uFF09\u3002")) : null, projSub === "globalParams" ? /* @__PURE__ */ (0, import_react.createElement)("div", null, /* @__PURE__ */ (0, import_react.createElement)("div", { className: "pp-group-title" }, "\u5168\u5C40\u8BF7\u6C42\u5934\uFF08\u63A5\u53E3\u540C\u540D\u5934\u4F18\u5148\uFF09"), /* @__PURE__ */ (0, import_react.createElement)("div", { className: "pp-table-wrap" }, /* @__PURE__ */ (0, import_react.createElement)(ParamTable, { rows: projSettings.globalParams.headers, onChange: (rows) => patchProjParams("headers", rows), emptyText: "\u65E0\u5168\u5C40\u8BF7\u6C42\u5934" })), /* @__PURE__ */ (0, import_react.createElement)("div", { className: "pp-group-title" }, "\u5168\u5C40 Query \u53C2\u6570\uFF08\u63A5\u53E3\u540C\u540D\u53C2\u6570\u4F18\u5148\uFF09"), /* @__PURE__ */ (0, import_react.createElement)("div", { className: "pp-table-wrap" }, /* @__PURE__ */ (0, import_react.createElement)(ParamTable, { rows: projSettings.globalParams.query, onChange: (rows) => patchProjParams("query", rows), emptyText: "\u65E0\u5168\u5C40 Query \u53C2\u6570" })), /* @__PURE__ */ (0, import_react.createElement)("div", { className: "pp-group-title" }, "\u5168\u5C40 Cookies\uFF08\u6392\u5728\u63A5\u53E3 Cookies \u4E4B\u540E\u5408\u5E76\u4E3A Cookie \u5934\uFF09"), /* @__PURE__ */ (0, import_react.createElement)("div", { className: "pp-table-wrap" }, /* @__PURE__ */ (0, import_react.createElement)(ParamTable, { rows: projSettings.globalParams.cookies, onChange: (rows) => patchProjParams("cookies", rows), emptyText: "\u65E0\u5168\u5C40 Cookies" }))) : null, projSub === "globalAuth" ? /* @__PURE__ */ (0, import_react.createElement)("div", null, /* @__PURE__ */ (0, import_react.createElement)("p", { className: "pp-meta" }, "\u63A5\u53E3 Auth \u7C7B\u578B\u4E3A\u300C\u65E0\u8BA4\u8BC1\u300D\u65F6\u5168\u5C40\u8BA4\u8BC1\u515C\u5E95\u751F\u6548\uFF1B\u63A5\u53E3\u81EA\u5E26\u8BA4\u8BC1\u65F6\u4E0D\u8986\u76D6\u3002"), /* @__PURE__ */ (0, import_react.createElement)("div", { className: "pp-form-row" }, /* @__PURE__ */ (0, import_react.createElement)("label", { className: "pp-form-label" }, "\u7C7B\u578B"), /* @__PURE__ */ (0, import_react.createElement)("select", { className: "pp-select", value: projSettings.globalAuth.type, onChange: (e) => patchProjAuth("type", e.target.value) }, AUTH_TYPES.map((t) => /* @__PURE__ */ (0, import_react.createElement)("option", { key: t, value: t }, AUTH_LABEL2[t] || t)))), projSettings.globalAuth.type === "bearer" ? /* @__PURE__ */ (0, import_react.createElement)("div", { className: "pp-form-row" }, /* @__PURE__ */ (0, import_react.createElement)("label", { className: "pp-form-label" }, "Token"), /* @__PURE__ */ (0, import_react.createElement)(
    "input",
    {
      className: "pp-input pp-input-mono",
      style: { flex: 1 },
      value: projSettings.globalAuth.token,
      onChange: (e) => patchProjAuth("token", e.target.value)
    }
  )) : null, projSettings.globalAuth.type === "basic" ? /* @__PURE__ */ (0, import_react.createElement)("div", null, /* @__PURE__ */ (0, import_react.createElement)("div", { className: "pp-form-row" }, /* @__PURE__ */ (0, import_react.createElement)("label", { className: "pp-form-label" }, "\u7528\u6237\u540D"), /* @__PURE__ */ (0, import_react.createElement)(
    "input",
    {
      className: "pp-input pp-input-mono",
      style: { flex: 1 },
      value: projSettings.globalAuth.username,
      onChange: (e) => patchProjAuth("username", e.target.value)
    }
  )), /* @__PURE__ */ (0, import_react.createElement)("div", { className: "pp-form-row" }, /* @__PURE__ */ (0, import_react.createElement)("label", { className: "pp-form-label" }, "\u5BC6\u7801"), /* @__PURE__ */ (0, import_react.createElement)(
    "input",
    {
      className: "pp-input pp-input-mono",
      style: { flex: 1 },
      value: projSettings.globalAuth.password,
      onChange: (e) => patchProjAuth("password", e.target.value)
    }
  ))) : null, projSettings.globalAuth.type === "apikey" ? /* @__PURE__ */ (0, import_react.createElement)("div", null, /* @__PURE__ */ (0, import_react.createElement)("div", { className: "pp-form-row" }, /* @__PURE__ */ (0, import_react.createElement)("label", { className: "pp-form-label" }, "Key"), /* @__PURE__ */ (0, import_react.createElement)(
    "input",
    {
      className: "pp-input pp-input-mono",
      style: { flex: 1 },
      value: projSettings.globalAuth.key,
      onChange: (e) => patchProjAuth("key", e.target.value)
    }
  )), /* @__PURE__ */ (0, import_react.createElement)("div", { className: "pp-form-row" }, /* @__PURE__ */ (0, import_react.createElement)("label", { className: "pp-form-label" }, "Value"), /* @__PURE__ */ (0, import_react.createElement)(
    "input",
    {
      className: "pp-input pp-input-mono",
      style: { flex: 1 },
      value: projSettings.globalAuth.value,
      onChange: (e) => patchProjAuth("value", e.target.value)
    }
  )), /* @__PURE__ */ (0, import_react.createElement)("div", { className: "pp-form-row" }, /* @__PURE__ */ (0, import_react.createElement)("label", { className: "pp-form-label" }, "\u4F4D\u7F6E"), /* @__PURE__ */ (0, import_react.createElement)("select", { className: "pp-select", value: projSettings.globalAuth.addTo, onChange: (e) => patchProjAuth("addTo", e.target.value) }, /* @__PURE__ */ (0, import_react.createElement)("option", { value: "header" }, "header"), /* @__PURE__ */ (0, import_react.createElement)("option", { value: "query" }, "query")))) : null, projSettings.globalAuth.type === "none" ? /* @__PURE__ */ (0, import_react.createElement)("p", { className: "pp-meta" }, "\u65E0\u8BA4\u8BC1") : null) : null, projSub === "scripts" ? /* @__PURE__ */ (0, import_react.createElement)("div", null, /* @__PURE__ */ (0, import_react.createElement)("div", { className: "pp-form-row", style: { alignItems: "flex-start" } }, /* @__PURE__ */ (0, import_react.createElement)("label", { className: "pp-form-label" }, "\u9879\u76EE\u524D\u7F6E\u811A\u672C"), /* @__PURE__ */ (0, import_react.createElement)(
    "textarea",
    {
      className: "pp-textarea pp-input-mono",
      rows: 6,
      style: { flex: 1 },
      placeholder: "// \u65E9\u4E8E\u63A5\u53E3\u524D\u7F6E\u811A\u672C\u6267\u884C\uFF0C\u53EF\u7528 pm.request / pm.environment.set / console.log",
      value: projSettings.preScript,
      onChange: (e) => patchProj("preScript", e.target.value),
      "aria-label": "\u9879\u76EE\u524D\u7F6E\u811A\u672C"
    }
  )), /* @__PURE__ */ (0, import_react.createElement)("div", { className: "pp-form-row", style: { alignItems: "flex-start" } }, /* @__PURE__ */ (0, import_react.createElement)("label", { className: "pp-form-label" }, "\u9879\u76EE\u540E\u7F6E\u811A\u672C"), /* @__PURE__ */ (0, import_react.createElement)(
    "textarea",
    {
      className: "pp-textarea pp-input-mono",
      rows: 6,
      style: { flex: 1 },
      placeholder: "// \u665A\u4E8E\u63A5\u53E3\u540E\u7F6E\u811A\u672C\u6267\u884C\uFF0C\u53EF\u7528 pm.response / pm.test / pm.globals.set",
      value: projSettings.postScript,
      onChange: (e) => patchProj("postScript", e.target.value),
      "aria-label": "\u9879\u76EE\u540E\u7F6E\u811A\u672C"
    }
  )), /* @__PURE__ */ (0, import_react.createElement)("p", { className: "pp-meta" }, "pm.* \u6C99\u7BB1\u6267\u884C\uFF1A\u65E5\u5FD7\u524D\u7F00\u5206\u522B\u4E3A\u300Cproject pre \u300D\u300Cproject post \u300D\uFF0C\u4E0E\u63A5\u53E3\u811A\u672C\u5171\u7528\u540C\u4E00\u6C99\u7BB1\u3002")) : null)) : null);
  return /* @__PURE__ */ (0, import_react.createElement)("div", { className: "pp-scope pp-page-flush", "data-page": "debug", ref: rootRef }, /* @__PURE__ */ (0, import_react.createElement)("div", { className: "pp-split" }, sidePanel, /* @__PURE__ */ (0, import_react.createElement)("div", { className: "pp-pane", style: { padding: 0, minHeight: 0, overflow: "auto" } }, /* @__PURE__ */ (0, import_react.createElement)("div", { className: "pp-debug-page" }, /* @__PURE__ */ (0, import_react.createElement)("div", { className: "pp-debug-topbar" }, /* @__PURE__ */ (0, import_react.createElement)(
    "input",
    {
      className: "pp-input pp-debug-name",
      placeholder: "\u672A\u547D\u540D\u63A5\u53E3",
      value: draft.name,
      onChange: (e) => patch("name", e.target.value),
      "aria-label": "\u63A5\u53E3\u540D\u79F0"
    }
  ), /* @__PURE__ */ (0, import_react.createElement)("div", { className: "pp-debug-actions" }, /* @__PURE__ */ (0, import_react.createElement)("button", { className: "pp-btn pp-btn-sm pp-btn-primary", onClick: saveEndpoint, title: "\u4FDD\u5B58\u4E3A\u63A5\u53E3" }, "\u4FDD\u5B58"), /* @__PURE__ */ (0, import_react.createElement)("button", { className: "pp-btn pp-btn-sm", onClick: send, disabled: sending, title: "\u8FD0\u884C\u672C\u6B21\u8BF7\u6C42" }, "\u8FD0\u884C"), /* @__PURE__ */ (0, import_react.createElement)("details", { className: "pp-debug-more" }, /* @__PURE__ */ (0, import_react.createElement)("summary", { className: "pp-btn pp-btn-sm" }, "\u66F4\u591A"), /* @__PURE__ */ (0, import_react.createElement)("a", { className: "pp-btn-link", href: "#/doc" }, "\u63A5\u53E3\u6587\u6863"), /* @__PURE__ */ (0, import_react.createElement)("a", { className: "pp-btn-link", href: "#/history" }, "\u8BF7\u6C42\u5386\u53F2")))), /* @__PURE__ */ (0, import_react.createElement)("div", { className: "pp-debug-meta" }, /* @__PURE__ */ (0, import_react.createElement)(
    "select",
    {
      className: "pp-select",
      value: projectId,
      onChange: (e) => openProject(e.target.value),
      "aria-label": "\u5F53\u524D\u9879\u76EE"
    },
    /* @__PURE__ */ (0, import_react.createElement)("option", { value: "" }, projects.length ? "\u8BF7\u9009\u62E9\u9879\u76EE" : "\u6682\u65E0\u9879\u76EE"),
    projects.map((p) => /* @__PURE__ */ (0, import_react.createElement)("option", { key: p.id, value: p.id }, p.name || p.id))
  ), /* @__PURE__ */ (0, import_react.createElement)(
    "select",
    {
      className: "pp-select",
      value: endpointId,
      onChange: (e) => openEndpoint(e.target.value),
      "aria-label": "\u5F53\u524D\u63A5\u53E3"
    },
    /* @__PURE__ */ (0, import_react.createElement)("option", { value: "" }, "\u5FEB\u6377\u8BF7\u6C42\uFF08\u4E0D\u9009\u63A5\u53E3\uFF09"),
    endpoints.map((e) => /* @__PURE__ */ (0, import_react.createElement)("option", { key: e.id, value: e.id }, (e.method || "GET") + " " + (e.name || e.url || e.id)))
  ), /* @__PURE__ */ (0, import_react.createElement)("select", { className: "pp-select", value: envId, onChange: (e) => setEnvId(e.target.value), "aria-label": "\u73AF\u5883" }, envs.length === 0 ? /* @__PURE__ */ (0, import_react.createElement)("option", { value: "" }, "\uFF08\u65E0\u73AF\u5883\uFF09") : null, envs.map((e) => /* @__PURE__ */ (0, import_react.createElement)("option", { key: e.id, value: e.id }, e.name)))), /* @__PURE__ */ (0, import_react.createElement)("div", { className: "pp-url-row" }, /* @__PURE__ */ (0, import_react.createElement)("div", { className: "pp-url-bar", "data-focused": urlFocused ? "true" : "false" }, /* @__PURE__ */ (0, import_react.createElement)(
    "select",
    {
      className: "pp-select pp-input-sm",
      value: draft.protocol || "http",
      onChange: (e) => {
        patch("protocol", e.target.value);
        const nextTabs = e.target.value === "websocket" ? WS_TABS : e.target.value === "grpc" || e.target.value === "dubbo" ? RPC_TABS : TABS;
        setTab((prev) => nextTabs.some((t) => t.id === prev) ? prev : "params");
      },
      "aria-label": "\u534F\u8BAE",
      title: "WebSocket \u8D70 WS \u8C03\u8BD5\u6A21\u5F0F\uFF1BgRPC / Dubbo \u8D70 RPC \u8C03\u7528\u9762\u677F\uFF1B\u5176\u4F59\u534F\u8BAE\u56DE\u843D HTTP"
    },
    /* @__PURE__ */ (0, import_react.createElement)("option", { value: "http" }, "HTTP"),
    /* @__PURE__ */ (0, import_react.createElement)("option", { value: "websocket" }, "WebSocket"),
    /* @__PURE__ */ (0, import_react.createElement)("option", { value: "grpc" }, "gRPC"),
    /* @__PURE__ */ (0, import_react.createElement)("option", { value: "dubbo" }, "Dubbo")
  ), wsMode ? /* @__PURE__ */ (0, import_react.createElement)("span", { className: "pp-method", "data-method": "WS", title: "WebSocket \u8FDE\u63A5" }, "WS") : rpcMode ? /* @__PURE__ */ (0, import_react.createElement)("span", { className: "pp-method", "data-method": "RPC", title: grpcMode ? "gRPC \u8C03\u7528" : "Dubbo \u8C03\u7528" }, "RPC") : /* @__PURE__ */ (0, import_react.createElement)(import_react.Fragment, null, /* @__PURE__ */ (0, import_react.createElement)("span", { className: "pp-method", "data-method": draft.method }, draft.method), /* @__PURE__ */ (0, import_react.createElement)(
    "select",
    {
      className: "pp-select pp-url-method",
      value: draft.method,
      onChange: (e) => patch("method", e.target.value),
      "aria-label": "\u8BF7\u6C42\u65B9\u6CD5"
    },
    METHODS2.map((m) => /* @__PURE__ */ (0, import_react.createElement)("option", { key: m, value: m }, m))
  )), /* @__PURE__ */ (0, import_react.createElement)("span", { className: "pp-url-pill", title: env && env.baseUrl ? env.baseUrl : "\u672A\u914D\u7F6E baseUrl" }, env && env.baseUrl ? env.baseUrl : "\u672A\u914D\u7F6E baseUrl"), /* @__PURE__ */ (0, import_react.createElement)(
    "input",
    {
      className: "pp-input",
      value: draft.url,
      placeholder: wsMode ? "ws://TARGET/path \u6216 /path\uFF08\u62FC baseUrl\uFF09\uFF0C\u652F\u6301 {{var}}" : grpcMode ? "http(s)://TARGET:port\uFF0C\u652F\u6301 {{var}}" : dubboMode ? "TARGET:port\uFF08Dubbo \u5730\u5740\uFF09\uFF0C\u652F\u6301 {{var}}" : "/api/v1/... \u6216 https://TARGET/endpoint\uFF0C\u652F\u6301 {{var}}",
      onChange: (e) => patch("url", e.target.value),
      onFocus: () => setUrlFocused(true),
      onBlur: () => setUrlFocused(false),
      "aria-label": "\u8BF7\u6C42\u8DEF\u5F84"
    }
  ), wsMode || rpcMode ? /* @__PURE__ */ (0, import_react.createElement)("span", { className: "pp-send-actions" }, wsMode ? wsState.status === "open" ? /* @__PURE__ */ (0, import_react.createElement)("button", { className: "pp-btn", onClick: wsDisconnect, title: "\u65AD\u5F00 WebSocket \u8FDE\u63A5" }, "\u65AD\u5F00") : /* @__PURE__ */ (0, import_react.createElement)(
    "button",
    {
      className: "pp-btn pp-btn-primary",
      onClick: wsConnect,
      disabled: wsState.status === "connecting" || !String(draft.url || "").trim(),
      title: String(draft.url || "").trim() ? "" : "\u5148\u586B\u5199\u8FDE\u63A5\u5730\u5740"
    },
    wsState.status === "connecting" ? "\u8FDE\u63A5\u4E2D\u2026" : "\u8FDE\u63A5"
  ) : /* @__PURE__ */ (0, import_react.createElement)(
    "button",
    {
      className: "pp-btn pp-btn-primary",
      onClick: rpcSend,
      disabled: sending || !String(draft.url || "").trim(),
      title: String(draft.url || "").trim() ? "" : "\u5148\u586B\u5199 RPC \u5730\u5740"
    },
    sending ? "\u53D1\u9001\u4E2D\u2026" : "\u53D1\u9001"
  )) : null), /* @__PURE__ */ (0, import_react.createElement)("span", { className: "pp-send-bar" }, /* @__PURE__ */ (0, import_react.createElement)(
    "button",
    {
      className: "pp-btn pp-btn-primary",
      onClick: sending ? cancel : send,
      disabled: !sending && !String(draft.url || "").trim(),
      title: sending ? "\u53D6\u6D88\u672C\u6B21\u53D1\u9001" : String(draft.url || "").trim() ? "\u53D1\u9001\u672C\u6B21\u8BF7\u6C42" : "\u5148\u586B\u5199\u8BF7\u6C42\u8DEF\u5F84"
    },
    sending ? "\u53D6\u6D88" : "\u53D1\u9001"
  ), /* @__PURE__ */ (0, import_react.createElement)("button", { className: "pp-btn", onClick: stageDraft, title: "\u6682\u5B58\u5230\u672C\u5730\u8349\u7A3F\uFF0C\u4E0D\u843D\u76D8\u9879\u76EE" }, "\u6682\u5B58"), /* @__PURE__ */ (0, import_react.createElement)("button", { className: "pp-btn", onClick: saveEndpoint, title: "\u4FDD\u5B58\u4E3A\u7528\u4F8B\uFF08\u843D\u76D8\u4E3A\u63A5\u53E3\uFF09" }, "\u4FDD\u5B58\u4E3A\u7528\u4F8B"))), finalUrl ? /* @__PURE__ */ (0, import_react.createElement)("p", { className: "pp-debug-url-full", title: finalUrl }, finalUrl) : null, isMock ? /* @__PURE__ */ (0, import_react.createElement)("p", { className: "pp-note pp-note-warn" }, "\u793A\u4F8B\u6570\u636E \u2014 window.__postapiApi \u672A\u6CE8\u5165\u6216\u8BFB\u53D6\u5931\u8D25\uFF0C\u53D1\u9001\u5C06\u8FD4\u56DE mock \u54CD\u5E94") : null, !project && !isMock ? /* @__PURE__ */ (0, import_react.createElement)("p", { className: "pp-debug-hint" }, "\u672A\u9009\u62E9\u9879\u76EE\uFF0C\u53EF\u76F4\u63A5\u586B\u5B8C\u6574 URL \u8C03\u8BD5\uFF08\u5FEB\u6377\u8BF7\u6C42\uFF09\uFF0C\u6216\u5230", /* @__PURE__ */ (0, import_react.createElement)("a", { className: "pp-btn-link", href: "#/doc" }, "\u63A5\u53E3\u6587\u6863"), "\u9009\u4E00\u4E2A\u63A5\u53E3") : null, error ? /* @__PURE__ */ (0, import_react.createElement)("p", { className: "pp-note pp-note-bad" }, error) : null, notice ? /* @__PURE__ */ (0, import_react.createElement)("p", { className: "pp-note" }, notice) : null, /* @__PURE__ */ (0, import_react.createElement)("div", { className: "pp-debug-split" }, /* @__PURE__ */ (0, import_react.createElement)("div", { className: "pp-debug-meta" }, /* @__PURE__ */ (0, import_react.createElement)(
    "select",
    {
      className: "pp-select pp-input-sm",
      value: envId,
      onChange: (e) => setEnvId(e.target.value),
      "aria-label": "\u73AF\u5883"
    },
    envs.length === 0 ? /* @__PURE__ */ (0, import_react.createElement)("option", { value: "" }, "\uFF08\u65E0\u73AF\u5883\uFF09") : null,
    envs.map((e) => /* @__PURE__ */ (0, import_react.createElement)("option", { key: e.id, value: e.id }, e.name))
  ), /* @__PURE__ */ (0, import_react.createElement)("span", { className: "pp-mono pp-meta pp-ellipsis", title: finalUrl || "" }, finalUrl || "\uFF08\u672A\u586B\u5199 URL\uFF09"), varRefs.length > 0 ? /* @__PURE__ */ (0, import_react.createElement)("span", { className: "pp-meta" }, "\u53D8\u91CF ", varRefs.join("\u3001"), missingVars.length > 0 ? "\uFF08\u672A\u5B9A\u4E49\uFF1A" + missingVars.join("\u3001") + "\uFF09" : "\uFF08\u5747\u5DF2\u5B9A\u4E49\uFF09") : null, /* @__PURE__ */ (0, import_react.createElement)("a", { className: "pp-meta", href: "#/history" }, "\u8BF7\u6C42\u5386\u53F2"), /* @__PURE__ */ (0, import_react.createElement)(
    "button",
    {
      className: "pp-btn pp-btn-sm pp-btn-ghost",
      onClick: async () => {
        try {
          await navigator.clipboard.writeText(buildCurl({
            method: draft.method,
            url: draft.url,
            params: draft.params,
            headers: draft.headers,
            auth: draft.auth,
            body: draft.body
          }, env && env.baseUrl));
          setSavedHint("\u5DF2\u590D\u5236 cURL");
        } catch (err) {
          setSavedHint("\u590D\u5236\u5931\u8D25\uFF1A" + (err && err.message ? err.message : String(err)));
        }
      }
    },
    "\u590D\u5236 cURL"
  )), !isMock && !String(draft.url || "").trim() ? /* @__PURE__ */ (0, import_react.createElement)("p", { className: "pp-note" }, "\u5F53\u524D\u9879\u76EE\u8FD8\u6CA1\u6709\u63A5\u53E3\uFF0C\u5148\u5230 ", /* @__PURE__ */ (0, import_react.createElement)("a", { href: "#/doc" }, "\u63A5\u53E3\u6587\u6863"), " \u6216 ", /* @__PURE__ */ (0, import_react.createElement)("a", { href: "#/overview" }, "\u603B\u89C8"), " \u65B0\u5EFA\u4E00\u4E2A\uFF0C\u4E5F\u53EF\u4EE5\u76F4\u63A5\u5728\u4E0A\u65B9\u586B\u5199\u5B8C\u6574 URL \u8C03\u8BD5\u3002") : null, isMock ? /* @__PURE__ */ (0, import_react.createElement)("p", { className: "pp-note pp-note-warn" }, "\u793A\u4F8B\u6570\u636E \u2014 window.__postapiApi \u672A\u6CE8\u5165\u6216\u8BFB\u53D6\u5931\u8D25\uFF0C\u53D1\u9001\u5C06\u8FD4\u56DE mock \u54CD\u5E94") : null, error ? /* @__PURE__ */ (0, import_react.createElement)("p", { className: "pp-note pp-note-bad" }, error) : null, rpcMode ? /* @__PURE__ */ (0, import_react.createElement)("div", { "data-rpc-panel": "true" }, grpcMode ? /* @__PURE__ */ (0, import_react.createElement)("div", null, /* @__PURE__ */ (0, import_react.createElement)("div", { className: "pp-form-row" }, /* @__PURE__ */ (0, import_react.createElement)("label", { className: "pp-form-label" }, "service"), /* @__PURE__ */ (0, import_react.createElement)(
    "input",
    {
      className: "pp-input pp-input-mono",
      style: { flex: 1 },
      value: draft.rpcService,
      placeholder: "\u5305\u540D.\u670D\u52A1\u540D\uFF0C\u5982 pkg.Greeter",
      onChange: (e) => patch("rpcService", e.target.value),
      "aria-label": "gRPC service"
    }
  )), /* @__PURE__ */ (0, import_react.createElement)("div", { className: "pp-form-row" }, /* @__PURE__ */ (0, import_react.createElement)("label", { className: "pp-form-label" }, "method"), /* @__PURE__ */ (0, import_react.createElement)(
    "input",
    {
      className: "pp-input pp-input-mono",
      style: { flex: 1 },
      value: draft.rpcMethod,
      placeholder: "\u5982 SayHello",
      onChange: (e) => patch("rpcMethod", e.target.value),
      "aria-label": "gRPC method"
    }
  )), /* @__PURE__ */ (0, import_react.createElement)("div", { className: "pp-form-row" }, /* @__PURE__ */ (0, import_react.createElement)("label", { className: "pp-form-label" }, ".proto"), /* @__PURE__ */ (0, import_react.createElement)(
    "textarea",
    {
      className: "pp-textarea pp-input-mono",
      rows: 8,
      style: { width: "100%" },
      value: draft.rpcProto,
      placeholder: "\u7C98\u8D34 .proto \u5168\u6587\uFF08service / message \u5B9A\u4E49\uFF09",
      onChange: (e) => patch("rpcProto", e.target.value),
      "aria-label": "proto \u5B9A\u4E49"
    }
  )), /* @__PURE__ */ (0, import_react.createElement)("div", { className: "pp-form-row" }, /* @__PURE__ */ (0, import_react.createElement)("label", { className: "pp-form-label" }, "\u6D88\u606F JSON"), /* @__PURE__ */ (0, import_react.createElement)(
    "textarea",
    {
      className: "pp-textarea pp-input-mono",
      rows: 6,
      style: { width: "100%" },
      value: draft.rpcMessage,
      placeholder: '{ "name": "world" }',
      onChange: (e) => patch("rpcMessage", e.target.value),
      "aria-label": "gRPC \u6D88\u606F"
    }
  )), /* @__PURE__ */ (0, import_react.createElement)("p", { className: "pp-meta" }, "metadata \u5728 Headers \u9875\u7B7E\u7EF4\u62A4\uFF08\u542F\u7528\u884C\u751F\u6548\uFF09\uFF1B\u7ED3\u679C\u542B trailers\uFF0Cstatus \u80F6\u56CA\u663E\u793A gRPC statusCode\u3002")) : /* @__PURE__ */ (0, import_react.createElement)("div", null, /* @__PURE__ */ (0, import_react.createElement)("div", { className: "pp-form-row" }, /* @__PURE__ */ (0, import_react.createElement)("label", { className: "pp-form-label" }, "interface"), /* @__PURE__ */ (0, import_react.createElement)(
    "input",
    {
      className: "pp-input pp-input-mono",
      style: { flex: 1 },
      value: draft.rpcInterface,
      placeholder: "\u5982 com.example.UserService",
      onChange: (e) => patch("rpcInterface", e.target.value),
      "aria-label": "Dubbo interface"
    }
  )), /* @__PURE__ */ (0, import_react.createElement)("div", { className: "pp-form-row" }, /* @__PURE__ */ (0, import_react.createElement)("label", { className: "pp-form-label" }, "method"), /* @__PURE__ */ (0, import_react.createElement)(
    "input",
    {
      className: "pp-input pp-input-mono",
      style: { flex: 1 },
      value: draft.rpcMethod,
      placeholder: "\u5982 getUser",
      onChange: (e) => patch("rpcMethod", e.target.value),
      "aria-label": "Dubbo method"
    }
  )), /* @__PURE__ */ (0, import_react.createElement)("div", { className: "pp-form-row" }, /* @__PURE__ */ (0, import_react.createElement)("label", { className: "pp-form-label" }, "version"), /* @__PURE__ */ (0, import_react.createElement)(
    "input",
    {
      className: "pp-input pp-input-mono",
      style: { flex: 1, maxWidth: 160 },
      value: draft.rpcVersion,
      placeholder: "\u5982 1.0.0\uFF08\u53EF\u7A7A\uFF09",
      onChange: (e) => patch("rpcVersion", e.target.value),
      "aria-label": "Dubbo version"
    }
  )), /* @__PURE__ */ (0, import_react.createElement)("div", { className: "pp-form-row" }, /* @__PURE__ */ (0, import_react.createElement)("label", { className: "pp-form-label" }, "group"), /* @__PURE__ */ (0, import_react.createElement)(
    "input",
    {
      className: "pp-input pp-input-mono",
      style: { flex: 1, maxWidth: 160 },
      value: draft.rpcGroup,
      placeholder: "\u5206\u7EC4\uFF08\u53EF\u7A7A\uFF09",
      onChange: (e) => patch("rpcGroup", e.target.value),
      "aria-label": "Dubbo group"
    }
  )), /* @__PURE__ */ (0, import_react.createElement)("div", { className: "pp-form-row" }, /* @__PURE__ */ (0, import_react.createElement)("label", { className: "pp-form-label" }, "\u53C2\u6570\u7C7B\u578B"), /* @__PURE__ */ (0, import_react.createElement)(
    "input",
    {
      className: "pp-input pp-input-mono",
      style: { flex: 1 },
      value: draft.rpcParamTypes,
      placeholder: "\u9017\u53F7\u5206\u9694\uFF0C\u5982 java.lang.String,java.lang.Integer",
      onChange: (e) => patch("rpcParamTypes", e.target.value),
      "aria-label": "parameterTypes"
    }
  )), /* @__PURE__ */ (0, import_react.createElement)("div", { className: "pp-form-row" }, /* @__PURE__ */ (0, import_react.createElement)("label", { className: "pp-form-label" }, "Args JSON"), /* @__PURE__ */ (0, import_react.createElement)(
    "textarea",
    {
      className: "pp-textarea pp-input-mono",
      rows: 5,
      style: { width: "100%" },
      value: draft.rpcArgs,
      placeholder: '[ "alice", 18 ]',
      onChange: (e) => patch("rpcArgs", e.target.value),
      "aria-label": "Dubbo \u53C2\u6570"
    }
  )), /* @__PURE__ */ (0, import_react.createElement)("div", { className: "pp-form-row" }, /* @__PURE__ */ (0, import_react.createElement)("label", { className: "pp-form-label" }, "\u6CDB\u5316\u8C03\u7528"), /* @__PURE__ */ (0, import_react.createElement)("input", { type: "checkbox", checked: draft.rpcGeneric !== false, onChange: (e) => patch("rpcGeneric", e.target.checked), "aria-label": "\u6CDB\u5316\u8C03\u7528" }), /* @__PURE__ */ (0, import_react.createElement)("span", { className: "pp-meta" }, "generic=true\uFF08\u9ED8\u8BA4\uFF09\uFF1A\u65E0\u9700\u672C\u5730\u63A5\u53E3\u7C7B\uFF0C\u5BBF\u4E3B\u6309 parameterTypes + args \u53D1\u8D77\u6CDB\u5316\u8C03\u7528")), /* @__PURE__ */ (0, import_react.createElement)("p", { className: "pp-meta" }, "attachments \u5728 Headers \u9875\u7B7E\u7EF4\u62A4\uFF08\u542F\u7528\u884C\u751F\u6548\uFF09\uFF1B\u7ED3\u679C value \u4EE5 JSON \u5C55\u793A\u3002"))) : null, /* @__PURE__ */ (0, import_react.createElement)("div", { className: "pp-tabs pp-tabs-lg pp-tabs-scroll" }, activeTabs.map((t) => /* @__PURE__ */ (0, import_react.createElement)("button", { key: t.id, className: "pp-tab", "data-active": tab === t.id, onClick: () => setTab(t.id) }, t.label))), /* @__PURE__ */ (0, import_react.createElement)("section", { className: "pp-pane pp-debug-request" }, tabBody, wsMode ? /* @__PURE__ */ (0, import_react.createElement)("div", { className: "pp-toolbar-inline", style: { marginTop: "var(--sp-3)" } }, /* @__PURE__ */ (0, import_react.createElement)(
    "input",
    {
      className: "pp-input pp-input-mono",
      style: { flex: 1 },
      placeholder: wsState.status === "open" ? "\u8F93\u5165\u8981\u53D1\u9001\u7684\u6D88\u606F\u2026" : "\u8FDE\u63A5\u5EFA\u7ACB\u540E\u53EF\u53D1\u9001\u6D88\u606F",
      value: wsInput,
      disabled: wsState.status !== "open",
      onChange: (e) => setWsInput(e.target.value),
      onKeyDown: (e) => {
        if (e.key === "Enter" && wsState.status === "open") wsSend();
      }
    }
  ), /* @__PURE__ */ (0, import_react.createElement)("button", { className: "pp-btn pp-btn-primary", onClick: wsSend, disabled: wsState.status !== "open" || wsInput === "" }, "\u53D1\u9001\u6D88\u606F")) : null, /* @__PURE__ */ (0, import_react.createElement)("div", { className: "pp-toolbar-inline", style: { marginTop: "var(--sp-3)" } }, /* @__PURE__ */ (0, import_react.createElement)("button", { className: "pp-btn", onClick: saveEndpoint }, "\u4FDD\u5B58\u4E3A\u63A5\u53E3"), savedHint ? /* @__PURE__ */ (0, import_react.createElement)("span", { className: "pp-note " + (savedHint.indexOf("\u5DF2\u4FDD\u5B58") === 0 || savedHint.indexOf("\u5DF2\u590D\u5236") === 0 ? "pp-note-ok" : "pp-note-bad") }, savedHint) : null)), /* @__PURE__ */ (0, import_react.createElement)("div", { className: "pp-dashline" }), /* @__PURE__ */ (0, import_react.createElement)("section", { className: "pp-pane pp-debug-response" }, wsMode ? wsPanel : /* @__PURE__ */ (0, import_react.createElement)(import_react.Fragment, null, canSaveExample ? /* @__PURE__ */ (0, import_react.createElement)("div", { className: "pp-debug-meta" }, /* @__PURE__ */ (0, import_react.createElement)("button", { className: "pp-btn pp-btn-sm", onClick: saveExample }, "\u4FDD\u5B58\u54CD\u5E94\u793A\u4F8B")) : null, resp && resp.status && !draft.id ? /* @__PURE__ */ (0, import_react.createElement)("p", { className: "pp-meta" }, "\u5F53\u524D\u662F\u5FEB\u6377\u8BF7\u6C42\uFF1A\u9009\u62E9\u6216\u4FDD\u5B58\u4E00\u4E2A\u63A5\u53E3\u540E\u624D\u80FD\u4FDD\u5B58\u54CD\u5E94\u793A\u4F8B") : null, /* @__PURE__ */ (0, import_react.createElement)(ResponsePanel, { resp, sending, onCancel: cancel }))))))));
}

// src/client/pages/mock.jsx
var import_react14 = require("react");

// src/client/pages/components/PageSidebar.jsx
function PageSidebar({ title, tag, search, onSearch, searchPlaceholder, action, children, label }) {
  const hasSearch = typeof onSearch === "function";
  return /* @__PURE__ */ (0, import_react.createElement)("nav", { className: "pp-panel", "aria-label": label || title || "\u4FA7\u680F" }, /* @__PURE__ */ (0, import_react.createElement)("div", { className: "pp-sider-title" }, /* @__PURE__ */ (0, import_react.createElement)("span", { className: "pp-sider-title-name" }, title), tag ? /* @__PURE__ */ (0, import_react.createElement)("span", { className: "pp-sider-title-tag" }, tag) : null), /* @__PURE__ */ (0, import_react.createElement)("div", { className: "pp-sider-tree" }, hasSearch ? /* @__PURE__ */ (0, import_react.createElement)("div", { className: "pp-sider-head" }, /* @__PURE__ */ (0, import_react.createElement)(
    "input",
    {
      className: "pp-input pp-input-sm",
      type: "search",
      value: search === void 0 || search === null ? "" : search,
      placeholder: searchPlaceholder || "\u641C\u7D22",
      "aria-label": searchPlaceholder || "\u641C\u7D22",
      onChange: (event) => onSearch(event.target.value)
    }
  ), action || null) : null, children));
}

// src/client/pages/mock.jsx
(window.__postapiQueue = window.__postapiQueue || []).push(["mock", MockPage]);
var RULES = ["fixed", "regex", "increment", "random", "template"];
var RULE_LABEL = { fixed: "\u56FA\u5B9A\u503C", regex: "\u6B63\u5219\u751F\u6210", increment: "\u81EA\u589E", random: "\u968F\u673A", template: "\u6A21\u677F" };
var FIELD_TYPES = ["string", "integer", "number", "boolean", "array", "object"];
var MOCK_PROJECT4 = {
  id: "proj_demo01",
  name: "\u8BA2\u5355\u4E2D\u5FC3\uFF08\u793A\u4F8B\u6570\u636E\uFF09",
  settings: { mockPort: 4010 },
  // 三层树需要的目录层级：根目录 + 子目录
  folders: [
    { id: "fld_01", name: "\u8BA2\u5355\u7BA1\u7406", parentId: null, order: 0 },
    { id: "fld_02", name: "\u652F\u4ED8", parentId: null, order: 1 }
  ],
  endpoints: [
    {
      id: "ep_1001",
      name: "\u67E5\u8BE2\u8BA2\u5355\u5217\u8868",
      method: "GET",
      url: "/api/v1/orders",
      folderId: "fld_01",
      order: 0,
      mock: {
        enabled: true,
        delayMs: 120,
        rules: [
          { id: "mk_01", endpointId: "ep_1001", field: "data.total", type: "integer", rule: "fixed", value: "42", enabled: true },
          { id: "mk_02", endpointId: "ep_1001", field: "data.items[0].orderId", type: "string", rule: "template", value: "ORD-{{$randomInt}}", enabled: true },
          { id: "mk_03", endpointId: "ep_1001", field: "data.items[0].status", type: "string", rule: "fixed", value: "PAID", enabled: false }
        ]
      },
      responses: [{ id: "res_a", name: "\u6210\u529F", code: 200, contentType: "application/json", body: "{}", headers: [], enabled: true, isDefault: true }]
    },
    {
      id: "ep_1002",
      name: "\u521B\u5EFA\u8BA2\u5355",
      method: "POST",
      url: "/api/v1/orders",
      folderId: "fld_01",
      order: 1,
      mock: { enabled: false, delayMs: 0, rules: [] },
      responses: [{ id: "res_b", name: "\u521B\u5EFA\u6210\u529F", code: 201, contentType: "application/json", body: "{}", headers: [], enabled: true, isDefault: true }]
    }
  ]
};
function resolveApi3() {
  return typeof window !== "undefined" ? window.__postapiApi : null;
}
function errText5(err) {
  return err && err.message ? err.message : String(err);
}
function blankRule(endpointId) {
  return { id: "", endpointId: endpointId || "", field: "", type: "string", rule: "fixed", value: "", enabled: true };
}
function hitUrls(projectId, endpoint, port) {
  const base = "http://127.0.0.1:" + (port || 4010);
  if (!projectId || !endpoint) return [];
  return [
    base + "/mock/" + projectId + "/" + endpoint.id,
    base + "/mock/" + projectId + (endpoint.url || "")
  ];
}
function enabledRuleCount(rules) {
  return (Array.isArray(rules) ? rules : []).filter((r) => r && r.enabled !== false).length;
}
function MockPage({ route, api }) {
  const rootRef = (0, import_react14.useRef)(null);
  (0, import_react14.useEffect)(() => applyTheme(rootRef.current), []);
  const apiRef = resolveApi3() || api;
  const [project, setProject] = (0, import_react14.useState)(MOCK_PROJECT4);
  const [projects, setProjects] = (0, import_react14.useState)([]);
  const [projectId, setProjectId] = (0, import_react14.useState)("");
  const [isMock, setIsMock] = (0, import_react14.useState)(true);
  const [error, setError] = (0, import_react14.useState)("");
  const [notice, setNotice] = (0, import_react14.useState)("");
  const [currentId, setCurrentId] = (0, import_react14.useState)("");
  const [delayMs, setDelayMs] = (0, import_react14.useState)(0);
  const [rules, setRules] = (0, import_react14.useState)([]);
  const [mockEnabled, setMockEnabled] = (0, import_react14.useState)(false);
  const [port, setPort] = (0, import_react14.useState)("4010");
  const [service, setService] = (0, import_react14.useState)({ running: false, port: 4010 });
  const [busy, setBusy] = (0, import_react14.useState)(false);
  const [pendingRemove, setPendingRemove] = (0, import_react14.useState)(-1);
  const [collapsed, setCollapsed] = (0, import_react14.useState)({});
  const [treeQuery, setTreeQuery] = (0, import_react14.useState)("");
  (0, import_react14.useEffect)(() => {
    const storage = apiRef && apiRef.storage;
    const mockApi = apiRef && apiRef.mock;
    let cancelled = false;
    if (!storage || typeof storage.listProjects !== "function") {
      setProject(MOCK_PROJECT4);
      setIsMock(true);
      const first = MOCK_PROJECT4.endpoints[0];
      setCurrentId(first.id);
      setRules(first.mock.rules);
      setDelayMs(first.mock.delayMs);
      setMockEnabled(first.mock.enabled);
      setPort(String(MOCK_PROJECT4.settings.mockPort));
    } else {
      Promise.resolve().then(() => storage.listProjects()).then((list) => {
        if (!cancelled && Array.isArray(list)) setProjects(list);
        const first = Array.isArray(list) && list.length ? list[0] : null;
        if (!cancelled && first) setProjectId(first.id);
        return first ? storage.getProject(first.id) : null;
      }).then((data) => {
        if (cancelled || !data) return;
        setProject(data);
        setIsMock(false);
      }).catch((err) => {
        if (cancelled) return;
        setProject(MOCK_PROJECT4);
        setIsMock(true);
        setError("\u8BFB\u53D6\u9879\u76EE\u5217\u8868\u5931\u8D25\uFF1A" + errText5(err));
      });
    }
    if (mockApi && typeof mockApi.status === "function") {
      Promise.resolve().then(() => mockApi.status()).then((st) => {
        if (cancelled || !st) return;
        setService({ running: Boolean(st.running), port: st.port || 4010 });
        if (st.port) setPort(String(st.port));
      }).catch(() => {
      });
    }
    return () => {
      cancelled = true;
    };
  }, [apiRef]);
  const endpoints = (0, import_react14.useMemo)(() => Array.isArray(project && project.endpoints) ? project.endpoints : [], [project]);
  const filteredProject = (0, import_react14.useMemo)(() => {
    if (!project) return project;
    const kw = treeQuery.trim().toLowerCase();
    if (!kw) return project;
    const keep = endpoints.filter((e) => String(e.name || "").toLowerCase().includes(kw) || String(e.url || "").toLowerCase().includes(kw) || String(e.method || "").toLowerCase().includes(kw));
    return { ...project, endpoints: keep };
  }, [project, endpoints, treeQuery]);
  const current = (0, import_react14.useMemo)(() => endpoints.find((e) => e && e.id === currentId) || endpoints[0] || null, [endpoints, currentId]);
  const urls = (0, import_react14.useMemo)(
    () => hitUrls(project && project.id, current, service.port || Number(port) || 4010),
    [project, current, service.port, port]
  );
  const openProject = (id) => {
    setProjectId(id);
    setError("");
    setNotice("");
    setPendingRemove(-1);
    if (!id) {
      setProject(null);
      setCurrentId("");
      setRules([]);
      setDelayMs(0);
      setMockEnabled(false);
      return;
    }
    const storage = apiRef && apiRef.storage;
    if (!storage || typeof storage.getProject !== "function") return;
    Promise.resolve().then(() => storage.getProject(id)).then((data) => {
      if (!data) return;
      setProject(data);
      setIsMock(false);
      const list = Array.isArray(data.endpoints) ? data.endpoints : [];
      const first = list[0] || null;
      setCurrentId(first ? first.id : "");
      setRules(first && first.mock && Array.isArray(first.mock.rules) ? first.mock.rules : []);
      setDelayMs(first && first.mock ? first.mock.delayMs || 0 : 0);
      setMockEnabled(Boolean(first && first.mock && first.mock.enabled));
      const savedPort = data.settings && data.settings.mockPort;
      if (savedPort) setPort(String(savedPort));
    }).catch((err) => setError("\u8BFB\u53D6\u9879\u76EE\u5931\u8D25\uFF1A" + errText5(err)));
  };
  const selectEndpoint = (ep) => {
    if (!ep) return;
    setCurrentId(ep.id);
    setRules(ep.mock && Array.isArray(ep.mock.rules) ? ep.mock.rules.map((r) => ({ ...r })) : []);
    setDelayMs(ep.mock ? ep.mock.delayMs || 0 : 0);
    setMockEnabled(Boolean(ep.mock && ep.mock.enabled));
    setNotice("");
    setPendingRemove(-1);
  };
  const persist = () => {
    if (!project || !current) {
      setNotice("\u4FDD\u5B58\u5931\u8D25\uFF1A\u5148\u9009\u62E9\u9879\u76EE\u4E0E\u63A5\u53E3");
      return;
    }
    const endpoint = { ...current, mock: { enabled: mockEnabled, delayMs: Number(delayMs) || 0, rules } };
    const storage = apiRef && apiRef.storage;
    if (!storage || typeof storage.saveEndpoint !== "function") {
      if (isMock) {
        setProject((prev) => prev ? {
          ...prev,
          endpoints: (prev.endpoints || []).map((e) => e.id === endpoint.id ? { ...e, mock: endpoint.mock } : e)
        } : prev);
        setNotice("\u5DF2\u4FDD\u5B58 Mock \u914D\u7F6E\uFF08\u793A\u4F8B\u6570\u636E\uFF1A\u672C\u5730\u672A\u843D\u76D8\uFF09");
        setError("");
      } else {
        setNotice("\u4FDD\u5B58\u5931\u8D25\uFF1Astorage.saveEndpoint \u4E0D\u53EF\u7528");
      }
      return;
    }
    setBusy(true);
    Promise.resolve().then(() => storage.saveEndpoint(project.id, endpoint)).then((saved) => {
      const mock = saved && saved.mock ? saved.mock : endpoint.mock;
      setProject((prev) => prev ? {
        ...prev,
        endpoints: (prev.endpoints || []).map((e) => e.id === endpoint.id ? { ...e, mock } : e)
      } : prev);
      setNotice("\u5DF2\u4FDD\u5B58 Mock \u914D\u7F6E");
      setError("");
    }).catch((err) => setNotice("\u4FDD\u5B58\u5931\u8D25\uFF1A" + errText5(err))).finally(() => setBusy(false));
  };
  const startService = () => {
    const mockApi = apiRef && apiRef.mock;
    const wantPort = Number(port) || 4010;
    if (!mockApi || typeof mockApi.start !== "function") {
      setNotice("\u542F\u52A8\u5931\u8D25\uFF1Aapi.mock.start \u4E0D\u53EF\u7528");
      return;
    }
    setBusy(true);
    Promise.resolve().then(() => mockApi.start({ projectId: project && project.id, port: wantPort })).then((st) => {
      setService({ running: true, port: st && st.port || wantPort });
      setNotice("Mock \u670D\u52A1\u5DF2\u542F\u52A8\uFF0C\u7AEF\u53E3 " + (st && st.port || wantPort));
    }).catch((err) => setNotice("\u542F\u52A8\u5931\u8D25\uFF1A" + errText5(err))).finally(() => setBusy(false));
  };
  const stopService = () => {
    const mockApi = apiRef && apiRef.mock;
    if (!mockApi || typeof mockApi.stop !== "function") {
      setNotice("\u505C\u6B62\u5931\u8D25\uFF1Aapi.mock.stop \u4E0D\u53EF\u7528");
      return;
    }
    setBusy(true);
    Promise.resolve().then(() => mockApi.stop()).then(() => {
      setService({ running: false, port: Number(port) || 4010 });
      setNotice("Mock \u670D\u52A1\u5DF2\u505C\u6B62");
    }).catch((err) => setNotice("\u505C\u6B62\u5931\u8D25\uFF1A" + errText5(err))).finally(() => setBusy(false));
  };
  const patchRule = (index, field, value) => {
    const next = rules.slice();
    next[index] = { ...next[index], [field]: value };
    setRules(next);
  };
  const removeRule = (index) => {
    if (pendingRemove !== index) {
      setPendingRemove(index);
      return;
    }
    setRules(rules.filter((_, i) => i !== index));
    setPendingRemove(-1);
  };
  const ruleRows = rules.length === 0 ? /* @__PURE__ */ (0, import_react.createElement)("tr", null, /* @__PURE__ */ (0, import_react.createElement)("td", { colSpan: 6, className: "pp-muted" }, "\u5C1A\u65E0\u89C4\u5219\uFF1B\u672A\u547D\u4E2D\u89C4\u5219\u65F6\u56DE\u843D\u9ED8\u8BA4\u54CD\u5E94\uFF08isDefault\uFF09")) : null;
  return /* @__PURE__ */ (0, import_react.createElement)("div", { className: "pp-scope pp-page-flush", "data-page": "mock", ref: rootRef }, /* @__PURE__ */ (0, import_react.createElement)("div", { className: "pp-split" }, /* @__PURE__ */ (0, import_react.createElement)(
    PageSidebar,
    {
      title: project && project.name || "\u9ED8\u8BA4\u9879\u76EE",
      tag: endpoints.length + " \u4E2A\u63A5\u53E3",
      search: treeQuery,
      onSearch: setTreeQuery,
      searchPlaceholder: "\u641C\u7D22\u63A5\u53E3\u540D\u79F0 / \u8DEF\u5F84",
      label: "\u63A5\u53E3\u5217\u8868",
      action: /* @__PURE__ */ (0, import_react.createElement)(
        "button",
        {
          className: "pp-btn pp-btn-sm pp-btn-primary",
          onClick: () => {
            if (typeof window !== "undefined") window.location.hash = "#/doc?new=1";
          },
          title: "\u5230\u63A5\u53E3\u6587\u6863\u9875\u65B0\u5EFA\u63A5\u53E3"
        },
        "+ \u65B0\u5EFA\u63A5\u53E3"
      )
    },
    /* @__PURE__ */ (0, import_react.createElement)("div", { className: "pp-toolbar-inline" }, /* @__PURE__ */ (0, import_react.createElement)(
      "select",
      {
        className: "pp-select pp-input-sm",
        value: projectId,
        onChange: (e) => openProject(e.target.value),
        "aria-label": "\u5F53\u524D\u9879\u76EE"
      },
      /* @__PURE__ */ (0, import_react.createElement)("option", { value: "" }, projects.length ? "\u8BF7\u9009\u62E9\u9879\u76EE" : "\u6682\u65E0\u9879\u76EE"),
      projects.map((p) => /* @__PURE__ */ (0, import_react.createElement)("option", { key: p.id, value: p.id }, p.name || p.id))
    )),
    project ? /* @__PURE__ */ (0, import_react.createElement)(
      FolderTree,
      {
        project: filteredProject,
        activeEndpointId: currentId,
        collapsed,
        onPick: (id) => selectEndpoint(endpoints.find((e) => e && e.id === id) || null),
        onToggle: (folderId) => setCollapsed((prev) => ({ ...prev, [folderId]: !prev[folderId] }))
      }
    ) : /* @__PURE__ */ (0, import_react.createElement)("div", { className: "pp-tree" }, /* @__PURE__ */ (0, import_react.createElement)(EmptyState, { text: "\u6682\u65E0\u63A5\u53E3", hint: "\u5728\u63A5\u53E3\u6587\u6863\u9875\u65B0\u5EFA\u63A5\u53E3\u540E\uFF0C\u53EF\u5728\u8FD9\u91CC\u914D\u7F6E Mock \u89C4\u5219" }))
  ), /* @__PURE__ */ (0, import_react.createElement)("div", { className: "pp-pane", style: { padding: 0, minHeight: 0, overflow: "auto" } }, /* @__PURE__ */ (0, import_react.createElement)("div", { className: "pp-overview-head" }, /* @__PURE__ */ (0, import_react.createElement)("span", { className: "pp-overview-title" }, "Mock"), /* @__PURE__ */ (0, import_react.createElement)("div", { className: "pp-overview-actions" }, /* @__PURE__ */ (0, import_react.createElement)("span", { className: "pp-pill " + (service.running ? "pp-pill-ok" : "pp-pill-warn") }, service.running ? "\u8FD0\u884C\u4E2D" : "\u5DF2\u505C\u6B62"), /* @__PURE__ */ (0, import_react.createElement)("span", { className: "pp-meta" }, "\u751F\u6548\u89C4\u5219 ", enabledRuleCount(rules), " \u6761"), /* @__PURE__ */ (0, import_react.createElement)("button", { className: "pp-btn pp-btn-primary pp-btn-sm", onClick: startService, disabled: busy || service.running }, "\u542F\u52A8"), /* @__PURE__ */ (0, import_react.createElement)("button", { className: "pp-btn pp-btn-sm", onClick: stopService, disabled: busy || !service.running }, "\u505C\u6B62"))), /* @__PURE__ */ (0, import_react.createElement)("div", { className: "pp-overview-content" }, /* @__PURE__ */ (0, import_react.createElement)("p", { className: "pp-muted" }, isMock ? "\u793A\u4F8B\u6570\u636E \u2014 window.__postapiApi \u672A\u6CE8\u5165\u6216\u8BFB\u53D6\u5931\u8D25\uFF0C\u4EE5\u4E0B\u4E3A\u6587\u4EF6\u5185 mock" : "\u6570\u636E\u6765\u6E90\uFF1Aapi.storage\uFF08listProjects / getProject / saveEndpoint\uFF09+ api.mock\uFF08start / stop / status\uFF09"), error ? /* @__PURE__ */ (0, import_react.createElement)("p", { className: "pp-error-text" }, error) : null, notice ? /* @__PURE__ */ (0, import_react.createElement)("p", { className: "pp-note" }, notice) : null, /* @__PURE__ */ (0, import_react.createElement)("div", { className: "pp-mock-layout" }, /* @__PURE__ */ (0, import_react.createElement)("div", { className: "pp-mock-side" }, /* @__PURE__ */ (0, import_react.createElement)("section", { className: "pp-card" }, /* @__PURE__ */ (0, import_react.createElement)("div", { className: "pp-card-title" }, "\u672C\u5730 Mock \u670D\u52A1"), /* @__PURE__ */ (0, import_react.createElement)("div", { className: "pp-form-grid" }, /* @__PURE__ */ (0, import_react.createElement)("label", { className: "pp-form-label" }, "\u7AEF\u53E3"), /* @__PURE__ */ (0, import_react.createElement)(
    "input",
    {
      className: "pp-input pp-input-sm pp-input-mono",
      value: port,
      onChange: (e) => setPort(e.target.value.replace(/[^0-9]/g, "")),
      placeholder: "4010"
    }
  ), /* @__PURE__ */ (0, import_react.createElement)("span", { className: "pp-form-label" }, "\u72B6\u6001"), /* @__PURE__ */ (0, import_react.createElement)("span", { className: "pp-meta" }, service.running ? "\u8FD0\u884C\u4E2D \xB7 \u7AEF\u53E3 " + (service.port || port) : "\u5DF2\u505C\u6B62")), /* @__PURE__ */ (0, import_react.createElement)("div", { className: "pp-group-title" }, "\u547D\u4E2D\u5730\u5740"), urls.length === 0 ? /* @__PURE__ */ (0, import_react.createElement)("p", { className: "pp-meta" }, "\u9009\u62E9\u9879\u76EE\u4E0E\u63A5\u53E3\u540E\u663E\u793A\u547D\u4E2D\u5730\u5740") : urls.map((u) => /* @__PURE__ */ (0, import_react.createElement)("div", { key: u, className: "pp-toolbar-inline", style: { marginBottom: "var(--sp-1)" } }, /* @__PURE__ */ (0, import_react.createElement)("pre", { className: "pp-pre", style: { margin: 0, flex: 1, minWidth: 0 } }, u), /* @__PURE__ */ (0, import_react.createElement)(
    "button",
    {
      className: "pp-btn pp-btn-sm pp-btn-ghost",
      title: "\u590D\u5236\u547D\u4E2D\u5730\u5740",
      onClick: async () => {
        try {
          await navigator.clipboard.writeText(u);
          setNotice("\u5DF2\u590D\u5236\u547D\u4E2D\u5730\u5740");
        } catch (err) {
          setError("\u590D\u5236\u5931\u8D25\uFF1A" + (err && err.message ? err.message : String(err)));
        }
      }
    },
    "\u590D\u5236"
  ))), /* @__PURE__ */ (0, import_react.createElement)("p", { className: "pp-meta", style: { marginTop: "var(--sp-2)" } }, "\u89C4\u5219\u4F18\u5148\u7EA7\uFF1A\u5B57\u6BB5\u89C4\u5219 \u2192 \u9ED8\u8BA4\u54CD\u5E94\uFF08isDefault\uFF09\u2192 200 ", "{}")), /* @__PURE__ */ (0, import_react.createElement)("section", { className: "pp-card" }, /* @__PURE__ */ (0, import_react.createElement)("div", { className: "pp-card-title" }, current ? current.name || current.url : "\u672A\u9009\u62E9\u63A5\u53E3"), /* @__PURE__ */ (0, import_react.createElement)("div", { className: "pp-form-grid" }, /* @__PURE__ */ (0, import_react.createElement)("label", { className: "pp-form-label" }, "\u542F\u7528 Mock"), /* @__PURE__ */ (0, import_react.createElement)("input", { type: "checkbox", checked: mockEnabled, onChange: (e) => setMockEnabled(e.target.checked) }), /* @__PURE__ */ (0, import_react.createElement)("label", { className: "pp-form-label" }, "\u5EF6\u8FDF (ms)"), /* @__PURE__ */ (0, import_react.createElement)(
    "input",
    {
      className: "pp-input pp-input-sm pp-input-mono",
      value: String(delayMs),
      onChange: (e) => setDelayMs(e.target.value.replace(/[^0-9]/g, ""))
    }
  )), /* @__PURE__ */ (0, import_react.createElement)("div", { className: "pp-group-title" }, "Mock \u89C4\u5219"), /* @__PURE__ */ (0, import_react.createElement)("div", { className: "pp-table-wrap" }, /* @__PURE__ */ (0, import_react.createElement)("table", { className: "pp-table" }, /* @__PURE__ */ (0, import_react.createElement)("thead", null, /* @__PURE__ */ (0, import_react.createElement)("tr", null, /* @__PURE__ */ (0, import_react.createElement)("th", { style: { width: "var(--col-xs)" } }, "\u542F\u7528"), /* @__PURE__ */ (0, import_react.createElement)("th", { style: { width: "var(--col-2xl)" } }, "\u5B57\u6BB5"), /* @__PURE__ */ (0, import_react.createElement)("th", { style: { width: "var(--col-md)" } }, "\u7C7B\u578B"), /* @__PURE__ */ (0, import_react.createElement)("th", { style: { width: "var(--col-lg)" } }, "\u89C4\u5219"), /* @__PURE__ */ (0, import_react.createElement)("th", null, "\u793A\u4F8B\u503C"), /* @__PURE__ */ (0, import_react.createElement)("th", { style: { width: "var(--col-md)" } }, "\u64CD\u4F5C"))), /* @__PURE__ */ (0, import_react.createElement)("tbody", null, ruleRows, rules.map((rule, index) => /* @__PURE__ */ (0, import_react.createElement)("tr", { key: index }, /* @__PURE__ */ (0, import_react.createElement)("td", null, /* @__PURE__ */ (0, import_react.createElement)(
    "input",
    {
      type: "checkbox",
      checked: rule.enabled !== false,
      onChange: (e) => patchRule(index, "enabled", e.target.checked)
    }
  )), /* @__PURE__ */ (0, import_react.createElement)("td", null, /* @__PURE__ */ (0, import_react.createElement)(
    "input",
    {
      className: "pp-cell-input pp-input-sm pp-input-mono",
      value: rule.field || "",
      placeholder: "data.items[0].id",
      onChange: (e) => patchRule(index, "field", e.target.value)
    }
  )), /* @__PURE__ */ (0, import_react.createElement)("td", null, /* @__PURE__ */ (0, import_react.createElement)(
    "select",
    {
      className: "pp-cell-input pp-input-sm",
      value: rule.type || "string",
      onChange: (e) => patchRule(index, "type", e.target.value)
    },
    FIELD_TYPES.map((t) => /* @__PURE__ */ (0, import_react.createElement)("option", { key: t, value: t }, t))
  )), /* @__PURE__ */ (0, import_react.createElement)("td", null, /* @__PURE__ */ (0, import_react.createElement)(
    "select",
    {
      className: "pp-cell-input pp-input-sm",
      value: rule.rule || "fixed",
      onChange: (e) => patchRule(index, "rule", e.target.value)
    },
    RULES.map((r) => /* @__PURE__ */ (0, import_react.createElement)("option", { key: r, value: r }, RULE_LABEL[r] || r))
  )), /* @__PURE__ */ (0, import_react.createElement)("td", null, /* @__PURE__ */ (0, import_react.createElement)(
    "input",
    {
      className: "pp-cell-input pp-input-sm pp-input-mono",
      value: rule.value || "",
      onChange: (e) => patchRule(index, "value", e.target.value)
    }
  )), /* @__PURE__ */ (0, import_react.createElement)("td", null, /* @__PURE__ */ (0, import_react.createElement)(
    "button",
    {
      className: "pp-btn pp-btn-sm pp-btn-ghost pp-btn-danger",
      onClick: () => removeRule(index)
    },
    pendingRemove === index ? "\u786E\u8BA4\u5220\u9664" : "\u5220\u9664"
  ))))))), /* @__PURE__ */ (0, import_react.createElement)("div", { className: "pp-toolbar-inline", style: { marginTop: "var(--sp-2)" } }, /* @__PURE__ */ (0, import_react.createElement)(
    "button",
    {
      className: "pp-btn pp-btn-sm pp-table-add",
      onClick: () => setRules(rules.concat([blankRule(current && current.id)])),
      disabled: !current
    },
    "+ \u6DFB\u52A0\u89C4\u5219"
  ), /* @__PURE__ */ (0, import_react.createElement)("button", { className: "pp-btn pp-btn-primary pp-btn-sm", onClick: persist, disabled: busy || !current }, "\u4FDD\u5B58\u914D\u7F6E"), /* @__PURE__ */ (0, import_react.createElement)("span", { className: "pp-meta" }, "\u89C4\u5219\u5199\u5165 endpoint.mock.rules\uFF08storage.saveEndpoint\uFF09")))))))));
}

// src/client/pages/schema.jsx
var import_react15 = __toESM(require("react"), 1);
(window.__postapiQueue = window.__postapiQueue || []).push(["schema", SchemaPage]);
var MOCK_SCHEMAS = [
  {
    id: "sch_sample_order",
    name: "Order",
    description: "\u8BA2\u5355\u5BF9\u8C61",
    jsonSchema: {
      type: "object",
      properties: {
        orderId: { type: "string", example: "ORD-001" },
        status: { type: "string", enum: ["CREATED", "PAID", "CANCELED"] },
        amount: { type: "number" },
        items: { type: "array", items: { type: "object", properties: { skuId: { type: "string" } } } }
      },
      required: ["orderId", "status"]
    }
  }
];
function localValidateSchema(text) {
  let parsed;
  try {
    parsed = JSON.parse(String(text || ""));
  } catch (err) {
    return { ok: false, error: "JSON \u89E3\u6790\u5931\u8D25\uFF1A" + (err && err.message ? err.message : String(err)) };
  }
  if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
    return { ok: false, error: "JSON Schema \u5FC5\u987B\u662F\u5BF9\u8C61" };
  }
  const hasShape = parsed.type || parsed.properties || parsed.items || parsed.$ref || parsed.allOf || parsed.oneOf || parsed.anyOf;
  if (!hasShape) return { ok: false, error: "JSON Schema \u81F3\u5C11\u9700\u8981 type / properties / items / $ref \u4E4B\u4E00" };
  if (parsed.type && !["object", "array", "string", "number", "integer", "boolean", "null"].includes(parsed.type)) {
    return { ok: false, error: "\u672A\u77E5 type\uFF1A" + String(parsed.type) };
  }
  return { ok: true, schema: parsed };
}
function localExampleFromSchema(schema) {
  if (!schema || typeof schema !== "object") return null;
  if (schema.example !== void 0) return schema.example;
  if (schema.default !== void 0) return schema.default;
  if (Array.isArray(schema.enum) && schema.enum.length > 0) return schema.enum[0];
  if (schema.$ref) return { $ref: schema.$ref };
  if (Array.isArray(schema.oneOf) && schema.oneOf.length > 0) return localExampleFromSchema(schema.oneOf[0]);
  if (Array.isArray(schema.anyOf) && schema.anyOf.length > 0) return localExampleFromSchema(schema.anyOf[0]);
  const type = schema.type || (schema.properties ? "object" : schema.items ? "array" : "string");
  if (type === "object") {
    const out = {};
    const props = schema.properties && typeof schema.properties === "object" ? schema.properties : {};
    for (const key of Object.keys(props)) out[key] = localExampleFromSchema(props[key]);
    return out;
  }
  if (type === "array") return [localExampleFromSchema(schema.items || { type: "string" })];
  if (type === "integer") return 0;
  if (type === "number") return 0;
  if (type === "boolean") return true;
  if (type === "null") return null;
  return "string";
}
function schemaFields(schema, depth = 0) {
  const out = [];
  if (!schema || typeof schema !== "object" || depth > 6) return out;
  const props = schema.properties && typeof schema.properties === "object" ? schema.properties : null;
  if (!props) return out;
  const required = Array.isArray(schema.required) ? schema.required : [];
  for (const key of Object.keys(props)) {
    const field = props[key] && typeof props[key] === "object" ? props[key] : {};
    const type = field.type || (field.properties ? "object" : field.items ? "array" : field.$ref ? "$ref" : "string");
    out.push({
      key,
      depth,
      type,
      required: required.includes(key),
      description: String(field.description || field.title || ""),
      example: field.example === void 0 ? "" : String(field.example)
    });
    if (type === "object") out.push(...schemaFields(field, depth + 1));
    else if (type === "array" && field.items) out.push(...schemaFields(field.items, depth + 1));
  }
  return out;
}
function errText6(err) {
  return err && err.message ? err.message : String(err);
}
function toText(value) {
  try {
    return JSON.stringify(value === void 0 ? {} : value, null, 2);
  } catch {
    return "{}";
  }
}
function SchemaPage(props) {
  const rootRef = (0, import_react15.useRef)(null);
  const api = props && props.api || (typeof window !== "undefined" ? window.__postapiApi : void 0);
  const storage = api && api.storage;
  const route = props && props.route || {};
  const [projects, setProjects] = (0, import_react15.useState)([]);
  const [projectId, setProjectId] = (0, import_react15.useState)("");
  const [schemas, setSchemas] = (0, import_react15.useState)([]);
  const [folders, setFolders] = (0, import_react15.useState)([]);
  const [isMock, setIsMock] = (0, import_react15.useState)(true);
  const [error, setError] = (0, import_react15.useState)("");
  const [notice, setNotice] = (0, import_react15.useState)("");
  const [currentId, setCurrentId] = (0, import_react15.useState)("");
  const [name, setName] = (0, import_react15.useState)("");
  const [description, setDescription] = (0, import_react15.useState)("");
  const [text, setText] = (0, import_react15.useState)(toText({ type: "object", properties: {} }));
  const [mode, setMode] = (0, import_react15.useState)("source");
  const [checkResult, setCheckResult] = (0, import_react15.useState)(null);
  const [example, setExample] = (0, import_react15.useState)("");
  const [pendingDelete, setPendingDelete] = (0, import_react15.useState)("");
  const [schemaFilter, setSchemaFilter] = (0, import_react15.useState)("");
  (0, import_react15.useEffect)(() => {
    applyTheme(rootRef.current);
  }, []);
  const applyMock = () => {
    setIsMock(true);
    setProjects([{ id: "schema_sample_project", name: "\u793A\u4F8B\u9879\u76EE" }]);
    setSchemas(MOCK_SCHEMAS);
    setFolders([]);
    pick(MOCK_SCHEMAS[0]);
  };
  const loadProject = async (id) => {
    if (!storage || typeof storage.getProject !== "function") {
      applyMock();
      return;
    }
    if (!id) {
      setSchemas([]);
      setFolders([]);
      return;
    }
    try {
      const loaded = await storage.getProject(id);
      if (!loaded) {
        setSchemas([]);
        setFolders([]);
        return;
      }
      const list = Array.isArray(loaded.schemas) ? loaded.schemas : [];
      setSchemas(list);
      setFolders(Array.isArray(loaded.folders) ? loaded.folders : []);
      setIsMock(false);
      const wanted = route.arg && list.find((s) => s.id === route.arg);
      if (wanted) pick(wanted);
    } catch (err) {
      setError("\u52A0\u8F7D\u9879\u76EE\u5931\u8D25\uFF1A" + errText6(err));
    }
  };
  (0, import_react15.useEffect)(() => {
    const boot = async () => {
      if (!storage || typeof storage.listProjects !== "function") {
        applyMock();
        return;
      }
      try {
        const list = await storage.listProjects();
        if (Array.isArray(list) && list.length > 0) {
          setProjects(list);
          setProjectId(list[0].id);
          await loadProject(list[0].id);
          const query = route.query && typeof route.query === "string" ? route.query : "";
          if (query.includes("new=1")) blank();
          return;
        }
        setIsMock(false);
      } catch (err) {
        setError("\u52A0\u8F7D\u9879\u76EE\u5217\u8868\u5931\u8D25\uFF1A" + errText6(err));
      }
    };
    boot();
  }, []);
  function pick(s) {
    setCurrentId(s.id || "");
    setName(s.name || "");
    setDescription(s.description || "");
    setText(toText(s.jsonSchema));
    setCheckResult(null);
    setExample("");
    setNotice("");
    setError("");
    setPendingDelete("");
  }
  const blank = () => {
    setCurrentId("");
    setName("\u65B0\u5EFA\u6A21\u578B");
    setDescription("");
    setText(toText({ type: "object", properties: {} }));
    setCheckResult(null);
    setExample("");
    setNotice("");
    setError("");
  };
  const validate = async () => {
    setError("");
    setCheckResult(null);
    if (api && api.schema && typeof api.schema.validate === "function") {
      try {
        const res2 = await api.schema.validate({ schema: safeParse(text) });
        setCheckResult({ ok: res2 && res2.ok !== false, message: res2 && res2.message || (res2 && res2.ok === false ? "\u6821\u9A8C\u672A\u901A\u8FC7" : "\u6821\u9A8C\u901A\u8FC7") });
        return;
      } catch (err) {
        setError("api.schema.validate \u8C03\u7528\u5931\u8D25\uFF1A" + errText6(err));
        return;
      }
    }
    const res = localValidateSchema(text);
    setCheckResult({
      ok: res.ok,
      message: res.ok ? "\u6821\u9A8C\u901A\u8FC7\uFF08\u672C\u5730\u964D\u7EA7\u6821\u9A8C\uFF1Aapi.schema.validate \u672A\u63D0\u4F9B\uFF09" : res.error + "\uFF08api.schema.validate \u672A\u63D0\u4F9B\uFF09"
    });
  };
  const makeExample = async () => {
    setError("");
    setExample("");
    const parsed2 = safeParse(text);
    if (api && api.schema && typeof api.schema.example === "function") {
      try {
        const res = await api.schema.example({ schema: parsed2 });
        setExample(toText(res && res.example !== void 0 ? res.example : res));
        return;
      } catch (err) {
        setError("api.schema.example \u8C03\u7528\u5931\u8D25\uFF1A" + errText6(err));
        return;
      }
    }
    setExample(toText(localExampleFromSchema(parsed2)));
  };
  const save = async () => {
    if (!storage || typeof storage.saveSchema !== "function") {
      setError("\u5F53\u524D\u6865\u672A\u63D0\u4F9B api.storage.saveSchema\uFF08\u5951\u7EA6 \xA73\uFF09");
      return;
    }
    const parsed2 = localValidateSchema(text);
    if (!parsed2.ok) {
      setError("\u4FDD\u5B58\u524D\u6821\u9A8C\u5931\u8D25\uFF1A" + parsed2.error);
      return;
    }
    setError("");
    setNotice("");
    try {
      const payload = { name: name || "\u672A\u547D\u540D\u6A21\u578B", description, jsonSchema: parsed2.schema };
      if (currentId) payload.id = currentId;
      const saved = await storage.saveSchema(projectId, payload);
      setNotice("\u5DF2\u4FDD\u5B58\u6A21\u578B\uFF1A" + (saved && saved.name || payload.name));
      if (saved && saved.id) setCurrentId(saved.id);
      await loadProject(projectId);
    } catch (err) {
      setError("\u4FDD\u5B58\u6A21\u578B\u5931\u8D25\uFF1A" + errText6(err));
    }
  };
  const remove = async () => {
    if (!currentId) {
      setError("\u8BF7\u5148\u9009\u4E2D\u4E00\u4E2A\u6A21\u578B");
      return;
    }
    if (pendingDelete !== currentId) {
      setPendingDelete(currentId);
      setNotice("\u518D\u6B21\u70B9\u51FB\u300C\u786E\u8BA4\u5220\u9664\u6A21\u578B\u300D\u5C06\u5220\u9664\u8BE5\u6A21\u578B");
      return;
    }
    if (!storage || typeof storage.deleteSchema !== "function") {
      setError("\u5F53\u524D\u6865\u672A\u63D0\u4F9B api.storage.deleteSchema\uFF08\u5951\u7EA6 \xA73\uFF09");
      return;
    }
    setError("");
    setPendingDelete("");
    try {
      await storage.deleteSchema(projectId, currentId);
      setNotice("\u5DF2\u5220\u9664\u6A21\u578B\uFF1A" + currentId);
      blank();
      await loadProject(projectId);
    } catch (err) {
      setError("\u5220\u9664\u6A21\u578B\u5931\u8D25\uFF1A" + errText6(err));
    }
  };
  const folderName = (folderId) => {
    const hit = folders.find((f) => f.id === folderId);
    return hit ? hit.name || hit.id : "";
  };
  const grouped = (() => {
    const map = /* @__PURE__ */ new Map();
    for (const s of schemas) {
      const label = folderName(s.folderId) || "\u672A\u5F52\u7C7B";
      if (!map.has(label)) map.set(label, []);
      map.get(label).push(s);
    }
    return [...map.entries()];
  })();
  const parsed = safeParse(text);
  const fields = schemaFields(parsed);
  const projectName = (projects.find((p) => p.id === projectId) || {}).name || "\u9ED8\u8BA4\u9879\u76EE";
  return /* @__PURE__ */ (0, import_react.createElement)("div", { className: "pp-scope pp-page-flush", "data-page": "schema", ref: rootRef }, /* @__PURE__ */ (0, import_react.createElement)("div", { className: "pp-split" }, /* @__PURE__ */ (0, import_react.createElement)("nav", { className: "pp-panel", "aria-label": "\u6570\u636E\u6A21\u578B\u6811" }, /* @__PURE__ */ (0, import_react.createElement)("div", { className: "pp-sider-title" }, /* @__PURE__ */ (0, import_react.createElement)("span", { className: "pp-sider-title-name" }, projectName), /* @__PURE__ */ (0, import_react.createElement)("span", { className: "pp-sider-title-tag" }, schemas.length, " \u4E2A\u6A21\u578B")), /* @__PURE__ */ (0, import_react.createElement)("div", { className: "pp-sider-tree" }, /* @__PURE__ */ (0, import_react.createElement)("div", { className: "pp-sider-head" }, /* @__PURE__ */ (0, import_react.createElement)(
    "input",
    {
      className: "pp-input pp-input-sm",
      type: "search",
      placeholder: "\u641C\u7D22\u6A21\u578B",
      value: schemaFilter,
      "aria-label": "\u641C\u7D22\u6A21\u578B",
      onChange: (e) => setSchemaFilter(e.target.value)
    }
  ), /* @__PURE__ */ (0, import_react.createElement)("button", { className: "pp-btn pp-btn-sm pp-btn-primary", onClick: blank }, "+ \u65B0\u5EFA\u6A21\u578B"), /* @__PURE__ */ (0, import_react.createElement)(
    "button",
    {
      className: "pp-btn pp-btn-sm pp-btn-ghost",
      disabled: !currentId,
      title: currentId ? "\u4EE5\u5F53\u524D\u6A21\u578B\u4E3A\u5E95\u7A3F\u65B0\u5EFA" : "\u5148\u9009\u4E2D\u4E00\u4E2A\u6A21\u578B",
      onClick: () => {
        const src = schemas.find((s) => s.id === currentId);
        setName((src && src.name || "\u6A21\u578B") + " \u526F\u672C");
        setText(toText(src && src.jsonSchema));
        setCheckResult(null);
        setNotice("\u5DF2\u590D\u5236\u4E3A\u672A\u4FDD\u5B58\u526F\u672C\uFF1A\u7F16\u8F91\u540D\u79F0\u540E\u70B9\u300C\u4FDD\u5B58\u300D");
      }
    },
    "\u590D\u5236"
  )), /* @__PURE__ */ (0, import_react.createElement)("div", { className: "pp-tree" }, grouped.map(([label, list]) => /* @__PURE__ */ (0, import_react.createElement)("div", { key: label }, /* @__PURE__ */ (0, import_react.createElement)("div", { className: "pp-tree-group" }, label), list.filter((s) => !schemaFilter.trim() || String(s.name || s.id).includes(schemaFilter.trim())).map((s) => /* @__PURE__ */ (0, import_react.createElement)(
    "div",
    {
      key: s.id,
      className: "pp-tree-row",
      "data-active": s.id === currentId ? "true" : "false",
      onClick: () => pick(s)
    },
    /* @__PURE__ */ (0, import_react.createElement)("span", { className: "pp-ellipsis" }, s.name || s.id)
  ))))), schemas.length === 0 ? /* @__PURE__ */ (0, import_react.createElement)(EmptyState, { text: "\u6682\u65E0\u6570\u636E\u6A21\u578B", hint: "\u70B9\u4E0A\u65B9\u300C+ \u65B0\u5EFA\u6A21\u578B\u300D\u521B\u5EFA\u7B2C\u4E00\u4E2A\u6A21\u578B" }) : null)), /* @__PURE__ */ (0, import_react.createElement)("div", { className: "pp-pane", style: { padding: 0, minHeight: 0, overflow: "auto" } }, /* @__PURE__ */ (0, import_react.createElement)("div", { className: "pp-overview-head" }, /* @__PURE__ */ (0, import_react.createElement)("span", { className: "pp-overview-title" }, "\u6570\u636E\u6A21\u578B"), /* @__PURE__ */ (0, import_react.createElement)("div", { className: "pp-overview-actions" }, /* @__PURE__ */ (0, import_react.createElement)("label", { className: "pp-meta" }, "\u9879\u76EE"), /* @__PURE__ */ (0, import_react.createElement)(
    "select",
    {
      className: "pp-select",
      value: projectId,
      onChange: (e) => {
        const v = e.target.value;
        setProjectId(v);
        loadProject(v);
      }
    },
    /* @__PURE__ */ (0, import_react.createElement)("option", { value: "" }, projects.length ? "\u8BF7\u9009\u62E9\u9879\u76EE" : "\u6682\u65E0\u9879\u76EE"),
    projects.map((p) => /* @__PURE__ */ (0, import_react.createElement)("option", { key: p.id, value: p.id }, p.name || p.id))
  ))), /* @__PURE__ */ (0, import_react.createElement)("div", { className: "pp-overview-content" }, /* @__PURE__ */ (0, import_react.createElement)("div", { className: "pp-toolbar" }, /* @__PURE__ */ (0, import_react.createElement)("span", { className: "pp-meta" }, isMock ? "\u793A\u4F8B\u6570\u636E \u2014 api.storage \u4E0D\u53EF\u7528\uFF0C\u4EE5\u4E0B\u4E3A\u6587\u4EF6\u5185 mock" : "\u6570\u636E\u6765\u6E90\uFF1Aapi.storage\uFF08getProject / saveSchema / deleteSchema\uFF09+ api.schema\uFF08validate / example\uFF09"), /* @__PURE__ */ (0, import_react.createElement)("span", { className: "pp-toolbar-spacer" }), /* @__PURE__ */ (0, import_react.createElement)("span", { className: "pp-meta" }, schemas.length, " \u4E2A\u6A21\u578B \xB7 ", folders.length, " \u4E2A\u76EE\u5F55")), error ? /* @__PURE__ */ (0, import_react.createElement)("div", { className: "pp-note pp-note-bad" }, error) : null, notice ? /* @__PURE__ */ (0, import_react.createElement)("div", { className: "pp-note pp-note-ok" }, notice) : null, /* @__PURE__ */ (0, import_react.createElement)("div", null, /* @__PURE__ */ (0, import_react.createElement)("div", { className: "pp-io-head" }, /* @__PURE__ */ (0, import_react.createElement)("span", { className: "pp-io-title" }, currentId ? "\u7F16\u8F91\u6A21\u578B" : "\u65B0\u5EFA\u6A21\u578B")), /* @__PURE__ */ (0, import_react.createElement)("div", { className: "pp-tabs pp-tabs-lg" }, /* @__PURE__ */ (0, import_react.createElement)(
    "button",
    {
      className: "pp-tab",
      "data-active": mode === "tree" ? "true" : "false",
      onClick: () => setMode("tree")
    },
    "\u5B57\u6BB5\u6811"
  ), /* @__PURE__ */ (0, import_react.createElement)(
    "button",
    {
      className: "pp-tab",
      "data-active": mode === "source" ? "true" : "false",
      onClick: () => setMode("source")
    },
    "\u6E90\u7801"
  )), /* @__PURE__ */ (0, import_react.createElement)("div", { className: "pp-form-grid", style: { marginBottom: "var(--sp-3)" } }, /* @__PURE__ */ (0, import_react.createElement)("label", { className: "pp-form-label" }, "\u540D\u79F0"), /* @__PURE__ */ (0, import_react.createElement)("input", { className: "pp-input", value: name, onChange: (e) => {
    setName(e.target.value);
    setNotice("");
  } }), /* @__PURE__ */ (0, import_react.createElement)("label", { className: "pp-form-label" }, "\u8BF4\u660E"), /* @__PURE__ */ (0, import_react.createElement)(
    "input",
    {
      className: "pp-input",
      value: description,
      onChange: (e) => {
        setDescription(e.target.value);
        setNotice("");
      }
    }
  )), mode === "source" ? (
    // JsonEditor 与调试页同组件：自带格式化/压缩工具条与行内报错（master 侧组件升级）
    /* @__PURE__ */ (0, import_react.createElement)(
      JsonEditor,
      {
        value: text,
        rows: 14,
        placeholder: '{ "type": "object" }',
        onChange: (v) => {
          setText(v);
          setCheckResult(null);
        }
      }
    )
  ) : /* @__PURE__ */ (0, import_react.createElement)("div", { className: "pp-table-wrap" }, /* @__PURE__ */ (0, import_react.createElement)("table", { className: "pp-table pp-table-wide" }, /* @__PURE__ */ (0, import_react.createElement)("thead", null, /* @__PURE__ */ (0, import_react.createElement)("tr", null, /* @__PURE__ */ (0, import_react.createElement)("th", null, "\u5B57\u6BB5\u540D"), /* @__PURE__ */ (0, import_react.createElement)("th", { style: { width: "var(--col-md)" } }, "\u7C7B\u578B"), /* @__PURE__ */ (0, import_react.createElement)("th", { style: { width: "var(--col-sm)" } }, "\u5FC5\u586B"), /* @__PURE__ */ (0, import_react.createElement)("th", null, "\u8BF4\u660E"), /* @__PURE__ */ (0, import_react.createElement)("th", { style: { width: "var(--col-lg)" } }, "\u793A\u4F8B"))), /* @__PURE__ */ (0, import_react.createElement)("tbody", null, fields.map((f) => /* @__PURE__ */ (0, import_react.createElement)("tr", { key: f.depth + "-" + f.key }, /* @__PURE__ */ (0, import_react.createElement)("td", { className: "pp-table-mono" }, /* @__PURE__ */ (0, import_react.createElement)("span", { style: { paddingLeft: "calc(var(--sp-3) * " + f.depth + ")" } }, f.key)), /* @__PURE__ */ (0, import_react.createElement)("td", null, /* @__PURE__ */ (0, import_react.createElement)("span", { className: "pp-pill" }, f.type)), /* @__PURE__ */ (0, import_react.createElement)("td", { className: "pp-meta" }, f.required ? "\u662F" : "-"), /* @__PURE__ */ (0, import_react.createElement)("td", { className: "pp-meta pp-ellipsis" }, f.description || "-"), /* @__PURE__ */ (0, import_react.createElement)("td", { className: "pp-table-mono pp-ellipsis" }, f.example || "-"))), fields.length === 0 ? /* @__PURE__ */ (0, import_react.createElement)("tr", null, /* @__PURE__ */ (0, import_react.createElement)("td", { colSpan: 5, className: "pp-muted" }, "\u5F53\u524D Schema \u65E0\u53EF\u5C55\u5F00\u5B57\u6BB5\uFF1B\u5207\u300C\u6E90\u7801\u6A21\u5F0F\u300D\u76F4\u63A5\u7F16\u8F91 JSON")) : null))), /* @__PURE__ */ (0, import_react.createElement)("div", { className: "pp-toolbar-inline", style: { marginTop: "var(--sp-3)" } }, /* @__PURE__ */ (0, import_react.createElement)("button", { className: "pp-btn", onClick: validate }, "\u6821\u9A8C"), /* @__PURE__ */ (0, import_react.createElement)("button", { className: "pp-btn", onClick: makeExample }, "\u751F\u6210\u793A\u4F8B"), /* @__PURE__ */ (0, import_react.createElement)("button", { className: "pp-btn pp-btn-primary", onClick: save }, "\u4FDD\u5B58"), /* @__PURE__ */ (0, import_react.createElement)("button", { className: "pp-btn pp-btn-danger", onClick: remove }, pendingDelete && pendingDelete === currentId ? "\u786E\u8BA4\u5220\u9664\u6A21\u578B" : "\u5220\u9664")), checkResult ? /* @__PURE__ */ (0, import_react.createElement)("div", { className: checkResult.ok ? "pp-note pp-note-ok" : "pp-note pp-note-bad", style: { marginTop: "var(--sp-3)" } }, checkResult.ok ? "\u901A\u8FC7\uFF1A" : "\u5931\u8D25\uFF1A", checkResult.message) : null, /* @__PURE__ */ (0, import_react.createElement)("div", { className: "pp-card-title", style: { marginTop: "var(--sp-4)" } }, "\u793A\u4F8B\u6570\u636E"), /* @__PURE__ */ (0, import_react.createElement)("pre", { className: "pp-pre pp-pre-scroll" }, example || "\uFF08\u70B9\u300C\u751F\u6210\u793A\u4F8B\u300D\u6309\u5F53\u524D JSON Schema \u751F\u6210\uFF09"))))));
}
function safeParse(text) {
  try {
    return JSON.parse(String(text || "{}"));
  } catch {
    return null;
  }
}

// src/client/pages/env.jsx
var import_react16 = __toESM(require("react"), 1);
(window.__postapiQueue = window.__postapiQueue || []).push(["env", EnvPage]);
var MOCK_PROJECTS2 = [{ id: "env_sample_project", name: "\u793A\u4F8B\u9879\u76EE" }];
var MOCK_PROJECT5 = {
  id: "env_sample_project",
  name: "\u793A\u4F8B\u9879\u76EE",
  environments: [
    {
      id: "env_dev",
      name: "\u5F00\u53D1\u73AF\u5883",
      baseUrl: "http://127.0.0.1:8080",
      isDefault: true,
      variables: [
        { key: "token", value: "dev-token", enabled: true, secret: true },
        { key: "tenantId", value: "t-1001", enabled: true, secret: false }
      ]
    },
    { id: "env_prod", name: "\u751F\u4EA7\u73AF\u5883", baseUrl: "https://api.example.test", isDefault: false, variables: [] }
  ],
  globals: { variables: [{ key: "userAgent", value: "postapi/0.1.0", enabled: true, secret: false }] }
};
var VAR_COLUMNS = [
  { key: "key", label: "\u53D8\u91CF\u540D" },
  { key: "value", label: "\u503C" },
  { key: "secret", label: "\u5BC6\u94A5" },
  { key: "enabled", label: "\u542F\u7528" },
  { key: "type", label: "\u7C7B\u578B" },
  { key: "op", label: "\u64CD\u4F5C" }
];
var ENV_TABS = [
  { id: "env", label: "\u73AF\u5883\u53D8\u91CF" },
  { id: "globals", label: "\u5168\u5C40\u53D8\u91CF" },
  { id: "priority", label: "\u4F18\u5148\u7EA7" }
];
var PRIORITY_ROWS = [
  { level: "1\uFF08\u6700\u9AD8\uFF09", scope: "\u63A5\u53E3\u5C40\u90E8\u53D8\u91CF", note: "params / headers / body \u91CC\u5199\u6B7B\u7684\u503C" },
  { level: "2", scope: "\u73AF\u5883\u53D8\u91CF", note: "\u5F53\u524D\u73AF\u5883 enabled \u7684\u53D8\u91CF" },
  { level: "3", scope: "\u5168\u5C40\u53D8\u91CF", note: "\u8DE8\u73AF\u5883\u5171\u7528" },
  { level: "4\uFF08\u6700\u4F4E\uFF09", scope: "\u52A8\u6001\u53D8\u91CF", note: "{{$timestamp}} \u7B49\u5185\u7F6E\u53D8\u91CF" }
];
function normalizeVars(list) {
  return (Array.isArray(list) ? list : []).filter((v) => v && typeof v === "object").map((v) => ({
    key: String(v.key || ""),
    value: String(v.value === void 0 || v.value === null ? "" : v.value),
    enabled: v.enabled !== false,
    secret: v.secret === true
  }));
}
function inferVarType(value, secret) {
  if (secret === true) return "secret";
  const raw = String(value === void 0 || value === null ? "" : value).trim();
  if (!raw) return "string";
  if (raw === "true" || raw === "false") return "boolean";
  if (/^-?\d+(\.\d+)?$/.test(raw)) return "number";
  if (raw.startsWith("{") || raw.startsWith("[")) {
    try {
      JSON.parse(raw);
      return "json";
    } catch {
      return "string";
    }
  }
  return "string";
}
function priorityRows() {
  return PRIORITY_ROWS.slice();
}
function envSummary(envs) {
  return (Array.isArray(envs) ? envs : []).map((e) => ({
    id: e.id,
    name: e.name || e.id,
    baseUrl: e.baseUrl || "",
    isDefault: e.isDefault === true,
    varCount: Array.isArray(e.variables) ? e.variables.length : 0
  }));
}
function errText7(err) {
  return err && err.message ? err.message : String(err);
}
function blankEnv() {
  return { name: "\u65B0\u73AF\u5883", baseUrl: "", isDefault: false, variables: [] };
}
function EnvPage(props) {
  const rootRef = (0, import_react16.useRef)(null);
  const api = props && props.api || (typeof window !== "undefined" ? window.__postapiApi : void 0);
  const storage = api && api.storage;
  const [projects, setProjects] = (0, import_react16.useState)([]);
  const [projectId, setProjectId] = (0, import_react16.useState)("");
  const [project, setProject] = (0, import_react16.useState)(null);
  const [isMock, setIsMock] = (0, import_react16.useState)(true);
  const [error, setError] = (0, import_react16.useState)("");
  const [notice, setNotice] = (0, import_react16.useState)("");
  const [draft, setDraft] = (0, import_react16.useState)(null);
  const [globals, setGlobals] = (0, import_react16.useState)([]);
  const [envTab, setEnvTab] = (0, import_react16.useState)("env");
  const [envFilter, setEnvFilter] = (0, import_react16.useState)("");
  const [pendingDelete, setPendingDelete] = (0, import_react16.useState)("");
  (0, import_react16.useEffect)(() => {
    applyTheme(rootRef.current);
  }, []);
  const applyMock = () => {
    const first = MOCK_PROJECT5.environments[0];
    setIsMock(true);
    setProject(MOCK_PROJECT5);
    setProjects(MOCK_PROJECTS2);
    setDraft({ ...first, variables: normalizeVars(first.variables) });
    setGlobals(normalizeVars(MOCK_PROJECT5.globals.variables));
  };
  const loadProject = async (id, keepId) => {
    if (!storage || typeof storage.getProject !== "function") {
      setIsMock(true);
      setProject(MOCK_PROJECT5);
      setDraft(MOCK_PROJECT5.environments[0]);
      setGlobals(normalizeVars(MOCK_PROJECT5.globals.variables));
      return;
    }
    if (!id) {
      setProject(null);
      setDraft(null);
      setGlobals([]);
      return;
    }
    try {
      const loaded = await storage.getProject(id);
      if (!loaded) {
        setProject(null);
        setDraft(null);
        setGlobals([]);
        return;
      }
      setProject(loaded);
      const envs2 = Array.isArray(loaded.environments) ? loaded.environments : [];
      const prevId = keepId !== void 0 ? keepId : draft && draft.id;
      const matched = envs2.find((e) => e.id === prevId) || (envs2.length > 0 ? envs2[0] : blankEnv());
      setDraft({ ...matched, variables: normalizeVars(matched && matched.variables) });
      setGlobals(normalizeVars(loaded.globals && loaded.globals.variables));
      setIsMock(false);
    } catch (err) {
      setError("\u52A0\u8F7D\u9879\u76EE\u5931\u8D25\uFF1A" + errText7(err));
    }
  };
  (0, import_react16.useEffect)(() => {
    const boot = async () => {
      if (!storage || typeof storage.listProjects !== "function") {
        applyMock();
        return;
      }
      try {
        const list = await storage.listProjects();
        if (Array.isArray(list) && list.length > 0) {
          setProjects(list);
          setProjectId(list[0].id);
          await loadProject(list[0].id);
          return;
        }
        setIsMock(false);
      } catch (err) {
        setError("\u52A0\u8F7D\u9879\u76EE\u5217\u8868\u5931\u8D25\uFF1A" + errText7(err));
      }
    };
    boot();
  }, []);
  const envs = Array.isArray(project && project.environments) ? project.environments : [];
  const projectName = project && project.name || (projects.find((p) => p.id === projectId) || {}).name || "\u9ED8\u8BA4\u9879\u76EE";
  const draftVars = normalizeVars(draft && draft.variables);
  const pickEnv = (env) => {
    setDraft({ ...env, variables: normalizeVars(env.variables) });
    setNotice("");
    setError("");
    setPendingDelete("");
  };
  const patchDraft = (patch) => {
    setDraft({ ...draft, ...patch });
    setNotice("");
  };
  const setVarAt = (i, patch) => {
    const next = normalizeVars(draft && draft.variables);
    next[i] = { ...next[i], ...patch };
    setDraft({ ...draft, variables: next });
    setNotice("");
  };
  const addVar = () => setDraft({
    ...draft,
    variables: normalizeVars(draft && draft.variables).concat([{ key: "", value: "", enabled: true, secret: false }])
  });
  const removeVar = (i) => setDraft({
    ...draft,
    variables: normalizeVars(draft && draft.variables).filter((_, idx) => idx !== i)
  });
  const setGlobalAt = (i, patch) => {
    const next = globals.slice();
    next[i] = { ...next[i], ...patch };
    setGlobals(next);
    setNotice("");
  };
  const addGlobal = () => setGlobals(globals.concat([{ key: "", value: "", enabled: true, secret: false }]));
  const removeGlobal = (i) => setGlobals(globals.filter((_, idx) => idx !== i));
  const saveEnv = async () => {
    if (!storage || typeof storage.saveEnvironment !== "function") {
      setError("\u5F53\u524D\u6865\u672A\u63D0\u4F9B api.storage.saveEnvironment\uFF08\u5951\u7EA6 \xA73\uFF09");
      return;
    }
    if (!String(draft && draft.name || "").trim()) {
      setError("\u73AF\u5883\u540D\u4E0D\u80FD\u4E3A\u7A7A");
      return;
    }
    setError("");
    setNotice("");
    try {
      const payload = { ...draft, variables: normalizeVars(draft.variables) };
      const saved = await storage.saveEnvironment(projectId, payload);
      setNotice("\u5DF2\u4FDD\u5B58\u73AF\u5883\uFF1A" + (saved && saved.name || payload.name));
      await loadProject(projectId, payload.id);
    } catch (err) {
      setError("\u4FDD\u5B58\u73AF\u5883\u5931\u8D25\uFF1A" + errText7(err));
    }
  };
  const removeEnv = async (envId) => {
    if (!envId) {
      setError("\u8BF7\u5148\u5728\u5DE6\u4FA7\u9009\u4E2D\u4E00\u4E2A\u73AF\u5883");
      return;
    }
    if (pendingDelete !== envId) {
      setPendingDelete(envId);
      setNotice("\u518D\u6B21\u70B9\u51FB\u300C\u786E\u8BA4\u5220\u9664\u73AF\u5883\u300D\u5C06\u5220\u9664\u8BE5\u73AF\u5883");
      return;
    }
    if (!storage || typeof storage.deleteEnvironment !== "function") {
      setError("\u5F53\u524D\u6865\u672A\u63D0\u4F9B api.storage.deleteEnvironment\uFF08\u5951\u7EA6 \xA73\uFF09");
      return;
    }
    setError("");
    setPendingDelete("");
    try {
      await storage.deleteEnvironment(projectId, envId);
      setNotice("\u5DF2\u5220\u9664\u73AF\u5883\uFF1A" + envId);
      await loadProject(projectId);
    } catch (err) {
      setError("\u5220\u9664\u73AF\u5883\u5931\u8D25\uFF1A" + errText7(err));
    }
  };
  const saveGlobals = async () => {
    if (!storage || typeof storage.saveGlobals !== "function") {
      setError("\u5F53\u524D\u6865\u672A\u63D0\u4F9B api.storage.saveGlobals\uFF08\u5951\u7EA6 \xA73\uFF09");
      return;
    }
    setError("");
    setNotice("");
    try {
      await storage.saveGlobals(projectId, { variables: globals });
      setNotice("\u5DF2\u4FDD\u5B58\u5168\u5C40\u53D8\u91CF");
      await loadProject(projectId);
    } catch (err) {
      setError("\u4FDD\u5B58\u5168\u5C40\u53D8\u91CF\u5931\u8D25\uFF1A" + errText7(err));
    }
  };
  const varTable2 = (rows, onChange, onRemove) => /* @__PURE__ */ (0, import_react.createElement)("table", { className: "pp-table pp-table-vars" }, /* @__PURE__ */ (0, import_react.createElement)("thead", null, /* @__PURE__ */ (0, import_react.createElement)("tr", null, VAR_COLUMNS.map((c) => /* @__PURE__ */ (0, import_react.createElement)("th", { key: c.key }, c.label)))), /* @__PURE__ */ (0, import_react.createElement)("tbody", null, rows.map((v, i) => /* @__PURE__ */ (0, import_react.createElement)("tr", { key: i }, /* @__PURE__ */ (0, import_react.createElement)("td", null, /* @__PURE__ */ (0, import_react.createElement)(
    "input",
    {
      className: "pp-input pp-input-sm pp-input-mono",
      style: { width: "100%" },
      value: v.key,
      onChange: (e) => onChange(i, { key: e.target.value })
    }
  )), /* @__PURE__ */ (0, import_react.createElement)("td", null, /* @__PURE__ */ (0, import_react.createElement)(
    "input",
    {
      className: "pp-input pp-input-sm pp-input-mono",
      style: { width: "100%" },
      type: v.secret ? "password" : "text",
      value: v.value,
      onChange: (e) => onChange(i, { value: e.target.value })
    }
  )), /* @__PURE__ */ (0, import_react.createElement)("td", null, /* @__PURE__ */ (0, import_react.createElement)("input", { type: "checkbox", checked: v.secret, onChange: (e) => onChange(i, { secret: e.target.checked }) })), /* @__PURE__ */ (0, import_react.createElement)("td", null, /* @__PURE__ */ (0, import_react.createElement)("input", { type: "checkbox", checked: v.enabled, onChange: (e) => onChange(i, { enabled: e.target.checked }) })), /* @__PURE__ */ (0, import_react.createElement)("td", null, /* @__PURE__ */ (0, import_react.createElement)("span", { className: "pp-meta" }, inferVarType(v.value, v.secret))), /* @__PURE__ */ (0, import_react.createElement)("td", null, /* @__PURE__ */ (0, import_react.createElement)("button", { className: "pp-btn pp-btn-sm pp-btn-ghost pp-btn-danger pp-icon-btn", onClick: () => onRemove(i), title: "\u5220\u9664\u8BE5\u53D8\u91CF", "aria-label": "\u5220\u9664\u8BE5\u53D8\u91CF" }, "\xD7")))), rows.length === 0 ? /* @__PURE__ */ (0, import_react.createElement)("tr", null, /* @__PURE__ */ (0, import_react.createElement)("td", { colSpan: VAR_COLUMNS.length, className: "pp-env-vars-empty" }, "\u6682\u65E0\u53D8\u91CF\uFF0C\u70B9\u4E0B\u65B9\u300C+ \u53D8\u91CF\u300D\u6DFB\u52A0")) : null));
  return /* @__PURE__ */ (0, import_react.createElement)("div", { className: "pp-scope pp-page-flush", "data-page": "env", ref: rootRef }, /* @__PURE__ */ (0, import_react.createElement)("div", { className: "pp-split" }, /* @__PURE__ */ (0, import_react.createElement)("nav", { className: "pp-panel pp-env-side", "aria-label": "\u73AF\u5883\u5217\u8868" }, /* @__PURE__ */ (0, import_react.createElement)("div", { className: "pp-sider-title" }, /* @__PURE__ */ (0, import_react.createElement)("span", { className: "pp-sider-title-name" }, projectName), /* @__PURE__ */ (0, import_react.createElement)("span", { className: "pp-sider-title-tag" }, envs.length, " \u4E2A\u73AF\u5883")), /* @__PURE__ */ (0, import_react.createElement)("div", { className: "pp-sider-tree" }, /* @__PURE__ */ (0, import_react.createElement)("div", { className: "pp-sider-head" }, /* @__PURE__ */ (0, import_react.createElement)(
    "input",
    {
      className: "pp-input pp-input-sm",
      placeholder: "\u641C\u7D22\u73AF\u5883",
      value: envFilter,
      onChange: (e) => setEnvFilter(e.target.value)
    }
  ), /* @__PURE__ */ (0, import_react.createElement)("button", { className: "pp-btn pp-btn-sm pp-btn-primary", onClick: () => pickEnv(blankEnv()) }, "+ \u65B0\u5EFA"), /* @__PURE__ */ (0, import_react.createElement)(
    "button",
    {
      className: "pp-btn pp-btn-sm pp-btn-ghost pp-btn-accent",
      title: "\u4EE5\u5F53\u524D\u73AF\u5883\u4E3A\u5E95\u7A3F\u65B0\u5EFA",
      onClick: () => pickEnv({ ...draft, id: "", name: (draft.name || "\u73AF\u5883") + " \u526F\u672C", isDefault: false })
    },
    "\u590D\u5236"
  )), /* @__PURE__ */ (0, import_react.createElement)("div", { className: "pp-tree" }, envSummary(envs).filter((e) => !envFilter.trim() || e.name.includes(envFilter.trim())).map((e) => /* @__PURE__ */ (0, import_react.createElement)(
    "div",
    {
      key: e.id,
      className: "pp-tree-row",
      "data-active": draft && draft.id === e.id ? "true" : "false",
      onClick: () => pickEnv(envs.find((x) => x.id === e.id) || blankEnv())
    },
    /* @__PURE__ */ (0, import_react.createElement)("span", { className: "pp-ellipsis" }, e.name, e.isDefault ? " \xB7 \u9ED8\u8BA4" : ""),
    /* @__PURE__ */ (0, import_react.createElement)("span", { className: "pp-tree-row-count" }, e.varCount)
  ))), envs.length === 0 ? /* @__PURE__ */ (0, import_react.createElement)(EmptyState, { text: "\u6682\u65E0\u73AF\u5883", hint: "\u70B9\u4E0A\u65B9\u300C+ \u65B0\u5EFA\u300D\u5EFA\u8349\u7A3F\uFF0C\u586B\u540D\u79F0\u4E0E\u524D\u7F6E URL \u540E\u70B9\u300C\u4FDD\u5B58\u73AF\u5883\u300D" }) : null)), /* @__PURE__ */ (0, import_react.createElement)("div", { className: "pp-pane", style: { padding: 0, minHeight: 0, overflow: "auto" } }, /* @__PURE__ */ (0, import_react.createElement)("div", { className: "pp-overview-head" }, /* @__PURE__ */ (0, import_react.createElement)("span", { className: "pp-overview-title" }, "\u73AF\u5883\u4E0E\u53D8\u91CF"), /* @__PURE__ */ (0, import_react.createElement)("div", { className: "pp-overview-actions" }, /* @__PURE__ */ (0, import_react.createElement)("label", { className: "pp-meta" }, "\u9879\u76EE"), /* @__PURE__ */ (0, import_react.createElement)(
    "select",
    {
      className: "pp-select",
      value: projectId,
      onChange: (e) => {
        const v = e.target.value;
        setProjectId(v);
        loadProject(v);
      }
    },
    /* @__PURE__ */ (0, import_react.createElement)("option", { value: "" }, projects.length ? "\u8BF7\u9009\u62E9\u9879\u76EE" : "\u6682\u65E0\u9879\u76EE"),
    projects.map((p) => /* @__PURE__ */ (0, import_react.createElement)("option", { key: p.id, value: p.id }, p.name || p.id))
  ))), /* @__PURE__ */ (0, import_react.createElement)("div", { className: "pp-overview-content" }, /* @__PURE__ */ (0, import_react.createElement)("div", { className: "pp-toolbar" }, /* @__PURE__ */ (0, import_react.createElement)("span", { className: "pp-meta" }, isMock ? "\u793A\u4F8B\u6570\u636E \u2014 api.storage \u4E0D\u53EF\u7528\uFF0C\u4EE5\u4E0B\u4E3A\u6587\u4EF6\u5185 mock" : "\u6570\u636E\u6765\u6E90\uFF1Aapi.storage\uFF08getProject / saveEnvironment / saveGlobals / deleteEnvironment\uFF09"), /* @__PURE__ */ (0, import_react.createElement)("span", { className: "pp-toolbar-spacer" }), /* @__PURE__ */ (0, import_react.createElement)("span", { className: "pp-meta" }, envs.length, " \u4E2A\u73AF\u5883 \xB7 ", globals.length, " \u4E2A\u5168\u5C40\u53D8\u91CF")), error ? /* @__PURE__ */ (0, import_react.createElement)("div", { className: "pp-note pp-note-bad" }, error) : null, notice ? /* @__PURE__ */ (0, import_react.createElement)("div", { className: "pp-note pp-note-ok" }, notice) : null, /* @__PURE__ */ (0, import_react.createElement)("div", { className: "pp-env-layout" }, /* @__PURE__ */ (0, import_react.createElement)("div", { className: "pp-env-main" }, /* @__PURE__ */ (0, import_react.createElement)("div", { className: "pp-tabs pp-tabs-lg" }, ENV_TABS.map((t) => /* @__PURE__ */ (0, import_react.createElement)(
    "button",
    {
      key: t.id,
      className: "pp-tab",
      "data-active": envTab === t.id ? "true" : "false",
      onClick: () => setEnvTab(t.id)
    },
    t.label
  ))), envTab === "env" ? /* @__PURE__ */ (0, import_react.createElement)("div", { className: "pp-env-pane" }, /* @__PURE__ */ (0, import_react.createElement)("div", { className: "pp-env-fields" }, /* @__PURE__ */ (0, import_react.createElement)("div", { className: "pp-env-field" }, /* @__PURE__ */ (0, import_react.createElement)("label", { className: "pp-form-label" }, "\u73AF\u5883\u540D"), /* @__PURE__ */ (0, import_react.createElement)("div", { className: "pp-env-field-row" }, /* @__PURE__ */ (0, import_react.createElement)(
    "input",
    {
      className: "pp-input",
      value: draft && draft.name || "",
      onChange: (e) => patchDraft({ name: e.target.value })
    }
  ), /* @__PURE__ */ (0, import_react.createElement)("label", { className: "pp-env-check" }, /* @__PURE__ */ (0, import_react.createElement)(
    "input",
    {
      type: "checkbox",
      checked: Boolean(draft && draft.isDefault),
      onChange: (e) => patchDraft({ isDefault: e.target.checked })
    }
  ), /* @__PURE__ */ (0, import_react.createElement)("span", null, "\u8BBE\u4E3A\u9ED8\u8BA4")))), /* @__PURE__ */ (0, import_react.createElement)("div", { className: "pp-env-field" }, /* @__PURE__ */ (0, import_react.createElement)("label", { className: "pp-form-label" }, "\u524D\u7F6E URL"), /* @__PURE__ */ (0, import_react.createElement)(
    "input",
    {
      className: "pp-input pp-input-mono",
      value: draft && draft.baseUrl || "",
      placeholder: "https://api.example.com\uFF08\u672B\u5C3E\u4E0D\u52A0\u659C\u6760\uFF09",
      onChange: (e) => patchDraft({ baseUrl: e.target.value })
    }
  ))), /* @__PURE__ */ (0, import_react.createElement)("div", { className: "pp-card-title" }, "\u73AF\u5883\u53D8\u91CF"), /* @__PURE__ */ (0, import_react.createElement)("div", { className: "pp-table-wrap" }, varTable2(draftVars, setVarAt, removeVar)), /* @__PURE__ */ (0, import_react.createElement)("div", { className: "pp-toolbar-inline", style: { marginTop: "var(--sp-3)" } }, /* @__PURE__ */ (0, import_react.createElement)("button", { className: "pp-btn pp-btn-sm", onClick: addVar }, "+ \u53D8\u91CF"), /* @__PURE__ */ (0, import_react.createElement)("button", { className: "pp-btn pp-btn-sm pp-btn-primary", onClick: saveEnv }, "\u4FDD\u5B58\u73AF\u5883"), /* @__PURE__ */ (0, import_react.createElement)(
    "button",
    {
      className: "pp-btn pp-btn-sm pp-btn-danger",
      style: { marginLeft: "auto" },
      disabled: !draft || !draft.id,
      title: !draft || !draft.id ? "\u8BE5\u73AF\u5883\u5C1A\u672A\u4FDD\u5B58\uFF0C\u65E0\u9700\u5220\u9664" : pendingDelete && draft && pendingDelete === draft.id ? "\u518D\u6B21\u70B9\u51FB\u786E\u8BA4\u5220\u9664\u8BE5\u73AF\u5883" : "",
      onClick: () => {
        if (draft && draft.id) removeEnv(draft.id);
      }
    },
    pendingDelete && draft && pendingDelete === draft.id ? "\u786E\u8BA4\u5220\u9664\u73AF\u5883" : "\u5220\u9664\u73AF\u5883"
  )), /* @__PURE__ */ (0, import_react.createElement)("div", { className: "pp-meta", style: { marginTop: "var(--sp-2)" } }, "\u4EC5\u542F\u7528\u7684\u53D8\u91CF\u53C2\u4E0E ", "{{key}}", " \u66FF\u6362\uFF1B\u5BC6\u94A5\u53D8\u91CF\u4EE5\u5BC6\u7801\u663E\u793A\u3002\u300C\u7C7B\u578B\u300D\u6309\u503C\u63A8\u65AD\u53EA\u8BFB\u5C55\u793A\uFF0C \u300C\u521D\u59CB\u503C / \u5F53\u524D\u503C\u300D\u5728\u672C\u63D2\u4EF6\u5951\u7EA6\u91CC\u5408\u5E76\u4E3A\u300C\u503C\u300D\u4E00\u5217\uFF08\u5355\u4E00\u5B58\u50A8\u503C\uFF09\u3002")) : null, envTab === "globals" ? /* @__PURE__ */ (0, import_react.createElement)("div", { className: "pp-env-pane" }, /* @__PURE__ */ (0, import_react.createElement)("div", { className: "pp-card-title" }, "\u5168\u5C40\u53D8\u91CF"), /* @__PURE__ */ (0, import_react.createElement)("div", { className: "pp-table-wrap" }, varTable2(globals, setGlobalAt, removeGlobal)), /* @__PURE__ */ (0, import_react.createElement)("div", { className: "pp-toolbar-inline", style: { marginTop: "var(--sp-3)" } }, /* @__PURE__ */ (0, import_react.createElement)("button", { className: "pp-btn pp-btn-sm", onClick: addGlobal }, "+ \u53D8\u91CF"), /* @__PURE__ */ (0, import_react.createElement)("button", { className: "pp-btn pp-btn-sm pp-btn-primary", onClick: saveGlobals }, "\u4FDD\u5B58\u5168\u5C40")), /* @__PURE__ */ (0, import_react.createElement)("div", { className: "pp-meta", style: { marginTop: "var(--sp-2)" } }, "\u8DE8\u73AF\u5883\u5171\u7528\uFF1B\u4E0E\u540C\u540D\u73AF\u5883\u53D8\u91CF\u5E76\u5B58\u65F6\u73AF\u5883\u4F18\u5148")) : null, envTab === "priority" ? /* @__PURE__ */ (0, import_react.createElement)("div", { className: "pp-env-pane" }, /* @__PURE__ */ (0, import_react.createElement)("div", { className: "pp-card-title" }, "\u53D8\u91CF\u4F18\u5148\u7EA7"), /* @__PURE__ */ (0, import_react.createElement)("div", { className: "pp-priority-list" }, priorityRows().map((r, i) => /* @__PURE__ */ (0, import_react.createElement)("div", { key: r.level, className: "pp-priority-item" }, /* @__PURE__ */ (0, import_react.createElement)("span", { className: "pp-priority-level" }, i + 1), /* @__PURE__ */ (0, import_react.createElement)("div", { className: "pp-priority-body" }, /* @__PURE__ */ (0, import_react.createElement)("span", { className: "pp-priority-scope" }, r.scope), /* @__PURE__ */ (0, import_react.createElement)("span", { className: "pp-priority-note" }, r.note))))), /* @__PURE__ */ (0, import_react.createElement)("div", { className: "pp-meta", style: { marginTop: "var(--sp-3)" } }, "\u540C\u540D\u53D8\u91CF\u6309\u6B64\u987A\u5E8F\u53D6\u7B2C\u4E00\u4E2A\u547D\u4E2D\u7684\u503C\uFF1B\u8D8A\u9760\u4E0A\u4F18\u5148\u7EA7\u8D8A\u9AD8")) : null))))));
}

// src/client/pages/history.jsx
var import_react17 = __toESM(require("react"), 1);
(window.__postapiQueue = window.__postapiQueue || []).push(["history", HistoryPage]);
var REPLAY_KEY2 = "postapi.debug.replay";
var MOCK_ENTRIES = [
  {
    id: "his_sample01",
    at: "2026-11-17T10:20:11.000Z",
    method: "GET",
    url: "http://127.0.0.1:8080/api/v1/orders?page=1",
    status: 200,
    timeMs: 42,
    bodySize: 512,
    request: { method: "GET", url: "/api/v1/orders", headers: [{ key: "Accept", value: "application/json" }], body: "" },
    response: { status: 200, headers: { "content-type": "application/json" }, body: '{\n  "code": 0\n}' }
  },
  {
    id: "his_sample02",
    at: "2026-11-17T09:05:03.000Z",
    method: "POST",
    url: "http://127.0.0.1:8080/api/v1/orders",
    status: 500,
    timeMs: 918,
    bodySize: 128,
    request: { method: "POST", url: "/api/v1/orders", headers: [{ key: "Content-Type", value: "application/json" }], body: '{"skuId":"SKU-1001"}' },
    response: { status: 500, headers: { "content-type": "application/json" }, body: '{\n  "error": "internal"\n}' }
  }
];
function fmtDateTime(iso) {
  if (!iso) return "-";
  return String(iso).slice(0, 19).replace("T", " ");
}
function fmtSize(bytes) {
  const n = Number(bytes);
  if (!Number.isFinite(n) || n < 0) return "-";
  if (n < 1024) return n + " B";
  if (n < 1024 * 1024) return (n / 1024).toFixed(1) + " KB";
  return (n / (1024 * 1024)).toFixed(1) + " MB";
}
function statusTone(status) {
  const s = Number(status);
  if (s >= 200 && s < 300) return "success";
  if (s >= 400 && s < 500) return "warning";
  return "error";
}
function pillClass(tone) {
  if (tone === "success") return "pp-pill pp-pill-ok";
  if (tone === "warning") return "pp-pill pp-pill-warn";
  return "pp-pill pp-pill-bad";
}
function replayPayload(entry) {
  const req = entry && entry.request || {};
  return {
    method: req.method || entry && entry.method || "GET",
    url: req.url || entry && entry.url || "",
    headers: Array.isArray(req.headers) ? req.headers : [],
    body: typeof req.body === "string" ? req.body : ""
  };
}
function matchesMethod(entry, method) {
  if (!method) return true;
  return String(entry && entry.method || "").toUpperCase() === String(method).toUpperCase();
}
function errText8(err) {
  return err && err.message ? err.message : String(err);
}
var METHODS3 = ["", "GET", "POST", "PUT", "DELETE", "PATCH"];
function HistoryPage(props) {
  const rootRef = (0, import_react17.useRef)(null);
  const api = props && props.api || (typeof window !== "undefined" ? window.__postapiApi : void 0);
  const storage = api && api.storage;
  const [projects, setProjects] = (0, import_react17.useState)([]);
  const [projectId, setProjectId] = (0, import_react17.useState)("");
  const [entries, setEntries] = (0, import_react17.useState)([]);
  const [isMock, setIsMock] = (0, import_react17.useState)(true);
  const [error, setError] = (0, import_react17.useState)("");
  const [notice, setNotice] = (0, import_react17.useState)("");
  const [detailId, setDetailId] = (0, import_react17.useState)("");
  const [pendingClear, setPendingClear] = (0, import_react17.useState)(false);
  const [method, setMethod] = (0, import_react17.useState)("");
  const [keyword, setKeyword] = (0, import_react17.useState)("");
  const [filterStatus, setFilterStatus] = (0, import_react17.useState)("");
  const [filterMethod, setFilterMethod] = (0, import_react17.useState)("");
  const [filterText, setFilterText] = (0, import_react17.useState)("");
  (0, import_react17.useEffect)(() => {
    applyTheme(rootRef.current);
  }, []);
  const applyMock = () => {
    setIsMock(true);
    setProjects([{ id: "history_sample_project", name: "\u793A\u4F8B\u9879\u76EE" }]);
    setEntries(MOCK_ENTRIES);
  };
  const load = async (id) => {
    if (!storage || typeof storage.getHistory !== "function") {
      applyMock();
      return;
    }
    if (!id) {
      setEntries([]);
      return;
    }
    try {
      const res = await storage.getHistory(id);
      const list = res && Array.isArray(res.entries) ? res.entries : [];
      setEntries(list);
      setIsMock(false);
      setError("");
    } catch (err) {
      setError("\u52A0\u8F7D\u5386\u53F2\u5931\u8D25\uFF1A" + errText8(err));
    }
  };
  (0, import_react17.useEffect)(() => {
    const boot = async () => {
      if (!storage || typeof storage.listProjects !== "function") {
        applyMock();
        return;
      }
      try {
        const list = await storage.listProjects();
        if (Array.isArray(list) && list.length > 0) {
          setProjects(list);
          setProjectId(list[0].id);
          await load(list[0].id);
          return;
        }
        setIsMock(false);
      } catch (err) {
        setError("\u52A0\u8F7D\u9879\u76EE\u5217\u8868\u5931\u8D25\uFF1A" + errText8(err));
      }
    };
    boot();
  }, []);
  const replay = (entry) => {
    try {
      localStorage.setItem(REPLAY_KEY2, JSON.stringify(replayPayload(entry)));
      setNotice("\u5DF2\u5199\u5165\u56DE\u653E\u5FEB\u7167\uFF08" + REPLAY_KEY2 + "\uFF09\uFF0C\u5207\u5230\u8C03\u8BD5\u9875\u540E\u6309\u6B64\u5FEB\u7167\u91CD\u53D1");
    } catch (err) {
      setError("\u5199\u5165\u56DE\u653E\u5FEB\u7167\u5931\u8D25\uFF1A" + errText8(err));
      return;
    }
    window.location.hash = "#/debug";
  };
  const clear = async () => {
    if (!pendingClear) {
      setPendingClear(true);
      setNotice("\u518D\u6B21\u70B9\u51FB\u300C\u786E\u8BA4\u6E05\u7A7A\u300D\u5C06\u5220\u9664\u5F53\u524D\u9879\u76EE\u5168\u90E8\u5386\u53F2");
      return;
    }
    if (!storage || typeof storage.clearHistory !== "function") {
      setError("\u5F53\u524D\u6865\u672A\u63D0\u4F9B api.storage.clearHistory\uFF08\u5951\u7EA6 \xA73\uFF09");
      return;
    }
    setPendingClear(false);
    setError("");
    try {
      const res = await storage.clearHistory(projectId);
      setNotice("\u5DF2\u6E05\u7A7A\u5386\u53F2\uFF1A" + (res && res.cleared || 0) + " \u6761");
      setDetailId("");
      await load(projectId);
    } catch (err) {
      setError("\u6E05\u7A7A\u5386\u53F2\u5931\u8D25\uFF1A" + errText8(err));
    }
  };
  const HISTORY_LIMIT = 200;
  const kw = String(keyword || "").trim().toLowerCase();
  const sorted = entries.slice().sort((a, b) => String(b && b.at || "").localeCompare(String(a && a.at || "")));
  const sideRows = sorted.filter((e) => !kw || String(e && e.url || "").toLowerCase().includes(kw) || String(e && e.method || "").toLowerCase().includes(kw)).slice(0, HISTORY_LIMIT);
  const currentProject = projects.find((p) => p && p.id === projectId);
  const sidePanel = /* @__PURE__ */ (0, import_react.createElement)("nav", { className: "pp-panel", "aria-label": "\u5386\u53F2\u8BB0\u5F55" }, /* @__PURE__ */ (0, import_react.createElement)("div", { className: "pp-sider-title" }, /* @__PURE__ */ (0, import_react.createElement)("span", { className: "pp-sider-title-name" }, currentProject ? currentProject.name || currentProject.id : "\u9ED8\u8BA4\u9879\u76EE"), /* @__PURE__ */ (0, import_react.createElement)("span", { className: "pp-sider-title-tag" }, sideRows.length + " \u6761")), /* @__PURE__ */ (0, import_react.createElement)("div", { className: "pp-sider-tree" }, /* @__PURE__ */ (0, import_react.createElement)("div", { className: "pp-sider-head" }, /* @__PURE__ */ (0, import_react.createElement)(
    "input",
    {
      className: "pp-input pp-input-sm",
      type: "search",
      value: keyword,
      placeholder: "\u641C\u7D22 URL / \u65B9\u6CD5",
      "aria-label": "\u641C\u7D22\u5386\u53F2",
      onChange: (e) => setKeyword(e.target.value)
    }
  ), /* @__PURE__ */ (0, import_react.createElement)("button", { className: "pp-btn pp-btn-sm pp-btn-danger", onClick: clear }, pendingClear ? "\u786E\u8BA4\u6E05\u7A7A" : "\u6E05\u7A7A\u5386\u53F2")), sideRows.map((e) => /* @__PURE__ */ (0, import_react.createElement)(
    "div",
    {
      key: e.id,
      className: "pp-tree-node",
      "data-active": detailId === e.id ? "true" : "false",
      onClick: () => setDetailId(detailId === e.id ? "" : e.id)
    },
    /* @__PURE__ */ (0, import_react.createElement)("span", { className: "pp-method", "data-method": e.method }, e.method),
    /* @__PURE__ */ (0, import_react.createElement)("span", { className: "pp-ellipsis" }, e.url || "-"),
    /* @__PURE__ */ (0, import_react.createElement)("span", { className: pillClass(statusTone(e.status)) }, e.status)
  )), sideRows.length === 0 ? /* @__PURE__ */ (0, import_react.createElement)(EmptyState, { text: "\u6682\u65E0\u5386\u53F2\u8BB0\u5F55", hint: "\u5728\u8C03\u8BD5\u9875\u53D1\u9001\u8BF7\u6C42\u540E\u81EA\u52A8\u8BB0\u5F55" }) : null));
  const detail = entries.find((e) => e.id === detailId);
  const filtered = entries.filter((e) => {
    if (!matchesMethod(e, method)) return false;
    if (filterStatus) {
      const seg = String(e.status).charAt(0) + "xx";
      if (seg !== filterStatus) return false;
    }
    if (filterMethod && String(e.method || "").toUpperCase() !== filterMethod) return false;
    if (filterText && String(e.url || "").toLowerCase().indexOf(filterText.toLowerCase()) < 0) return false;
    return true;
  });
  return /* @__PURE__ */ (0, import_react.createElement)("div", { className: "pp-scope pp-page-flush", "data-page": "history", ref: rootRef }, /* @__PURE__ */ (0, import_react.createElement)("div", { className: "pp-split" }, sidePanel, /* @__PURE__ */ (0, import_react.createElement)("div", { className: "pp-pane", style: { padding: 0, minHeight: 0, overflow: "auto" } }, /* @__PURE__ */ (0, import_react.createElement)("div", { className: "pp-overview-head" }, /* @__PURE__ */ (0, import_react.createElement)("span", { className: "pp-overview-title" }, "\u8BF7\u6C42\u5386\u53F2"), /* @__PURE__ */ (0, import_react.createElement)("div", { className: "pp-overview-actions" }, /* @__PURE__ */ (0, import_react.createElement)("label", { className: "pp-meta" }, "\u9879\u76EE"), /* @__PURE__ */ (0, import_react.createElement)(
    "select",
    {
      className: "pp-select",
      value: projectId,
      onChange: (e) => {
        const v = e.target.value;
        setProjectId(v);
        load(v);
      }
    },
    /* @__PURE__ */ (0, import_react.createElement)("option", { value: "" }, projects.length ? "\u8BF7\u9009\u62E9\u9879\u76EE" : "\u6682\u65E0\u9879\u76EE"),
    projects.map((p) => /* @__PURE__ */ (0, import_react.createElement)("option", { key: p.id, value: p.id }, p.name || p.id))
  ), /* @__PURE__ */ (0, import_react.createElement)("label", { className: "pp-meta" }, "\u65B9\u6CD5"), /* @__PURE__ */ (0, import_react.createElement)("select", { className: "pp-select pp-input-sm", value: method, onChange: (e) => setMethod(e.target.value) }, METHODS3.map((m) => /* @__PURE__ */ (0, import_react.createElement)("option", { key: m || "all", value: m }, m || "\u5168\u90E8"))), /* @__PURE__ */ (0, import_react.createElement)("button", { className: "pp-btn", onClick: () => load(projectId) }, "\u5237\u65B0"))), /* @__PURE__ */ (0, import_react.createElement)("div", { className: "pp-overview-content", style: { padding: "var(--sp-4) var(--sp-5)" } }, /* @__PURE__ */ (0, import_react.createElement)("div", { className: "pp-toolbar" }, /* @__PURE__ */ (0, import_react.createElement)("select", { className: "pp-select pp-input-sm", value: filterStatus, onChange: (e) => setFilterStatus(e.target.value), "aria-label": "\u6309\u72B6\u6001\u7B5B\u9009" }, /* @__PURE__ */ (0, import_react.createElement)("option", { value: "" }, "\u5168\u90E8\u72B6\u6001"), /* @__PURE__ */ (0, import_react.createElement)("option", { value: "2xx" }, "2xx"), /* @__PURE__ */ (0, import_react.createElement)("option", { value: "3xx" }, "3xx"), /* @__PURE__ */ (0, import_react.createElement)("option", { value: "4xx" }, "4xx"), /* @__PURE__ */ (0, import_react.createElement)("option", { value: "5xx" }, "5xx")), /* @__PURE__ */ (0, import_react.createElement)("select", { className: "pp-select pp-input-sm", value: filterMethod, onChange: (e) => setFilterMethod(e.target.value), "aria-label": "\u6309\u65B9\u6CD5\u7B5B\u9009" }, /* @__PURE__ */ (0, import_react.createElement)("option", { value: "" }, "\u5168\u90E8\u65B9\u6CD5"), ["GET", "POST", "PUT", "DELETE", "PATCH"].map((m) => /* @__PURE__ */ (0, import_react.createElement)("option", { key: m, value: m }, m))), /* @__PURE__ */ (0, import_react.createElement)(
    "input",
    {
      className: "pp-input pp-input-sm",
      style: { width: "180px" },
      placeholder: "\u6309 URL \u8FC7\u6EE4",
      value: filterText,
      onChange: (e) => setFilterText(e.target.value)
    }
  ), /* @__PURE__ */ (0, import_react.createElement)("span", { className: "pp-toolbar-spacer" }), /* @__PURE__ */ (0, import_react.createElement)("span", { className: "pp-meta" }, isMock ? "\u793A\u4F8B\u6570\u636E \u2014 api.storage.getHistory \u4E0D\u53EF\u7528\uFF0C\u4EE5\u4E0B\u4E3A\u6587\u4EF6\u5185 mock" : "\u6570\u636E\u6765\u6E90\uFF1Aapi.storage\uFF08getHistory / clearHistory\uFF09"), /* @__PURE__ */ (0, import_react.createElement)("span", { className: "pp-toolbar-spacer" }), /* @__PURE__ */ (0, import_react.createElement)("span", { className: "pp-meta" }, filtered.length, " / ", entries.length, " \u6761")), error ? /* @__PURE__ */ (0, import_react.createElement)("div", { className: "pp-note pp-note-bad" }, error) : null, notice ? /* @__PURE__ */ (0, import_react.createElement)("div", { className: "pp-note pp-note-ok" }, notice) : null, /* @__PURE__ */ (0, import_react.createElement)("div", { className: "pp-card" }, /* @__PURE__ */ (0, import_react.createElement)("div", { className: "pp-table-wrap" }, /* @__PURE__ */ (0, import_react.createElement)("table", { className: "pp-table pp-table-wide" }, /* @__PURE__ */ (0, import_react.createElement)("thead", null, /* @__PURE__ */ (0, import_react.createElement)("tr", null, /* @__PURE__ */ (0, import_react.createElement)("th", { style: { width: "var(--col-xl)" } }, "\u65F6\u95F4"), /* @__PURE__ */ (0, import_react.createElement)("th", { style: { width: "var(--col-sm)" } }, "\u65B9\u6CD5"), /* @__PURE__ */ (0, import_react.createElement)("th", null, "URL"), /* @__PURE__ */ (0, import_react.createElement)("th", { style: { width: "var(--col-sm)" } }, "\u72B6\u6001"), /* @__PURE__ */ (0, import_react.createElement)("th", { style: { width: "var(--col-sm)" } }, "\u8017\u65F6"), /* @__PURE__ */ (0, import_react.createElement)("th", { style: { width: "var(--col-md)" } }, "\u5927\u5C0F"), /* @__PURE__ */ (0, import_react.createElement)("th", { style: { width: "var(--col-lg)" } }, "\u64CD\u4F5C"))), /* @__PURE__ */ (0, import_react.createElement)("tbody", null, filtered.map((e) => /* @__PURE__ */ (0, import_react.createElement)(
    "tr",
    {
      key: e.id,
      "data-active": detailId === e.id ? "true" : "false",
      "data-clickable": "true",
      onClick: () => setDetailId(detailId === e.id ? "" : e.id)
    },
    /* @__PURE__ */ (0, import_react.createElement)("td", { className: "pp-meta" }, fmtDateTime(e.at)),
    /* @__PURE__ */ (0, import_react.createElement)("td", null, /* @__PURE__ */ (0, import_react.createElement)("span", { className: "pp-method", "data-method": e.method }, e.method)),
    /* @__PURE__ */ (0, import_react.createElement)("td", { className: "pp-table-mono pp-cell-clip", title: e.url }, e.url),
    /* @__PURE__ */ (0, import_react.createElement)("td", null, /* @__PURE__ */ (0, import_react.createElement)("span", { className: pillClass(statusTone(e.status)) }, e.status)),
    /* @__PURE__ */ (0, import_react.createElement)("td", { className: "pp-meta" }, e.timeMs, " ms"),
    /* @__PURE__ */ (0, import_react.createElement)("td", { className: "pp-meta" }, fmtSize(e.bodySize)),
    /* @__PURE__ */ (0, import_react.createElement)("td", { onClick: (ev) => ev.stopPropagation() }, /* @__PURE__ */ (0, import_react.createElement)("span", { className: "pp-row-actions" }, /* @__PURE__ */ (0, import_react.createElement)("button", { className: "pp-btn pp-btn-sm", onClick: () => setDetailId(detailId === e.id ? "" : e.id) }, "\u8BE6\u60C5"), /* @__PURE__ */ (0, import_react.createElement)("button", { className: "pp-btn pp-btn-sm", onClick: () => replay(e) }, "\u56DE\u653E")))
  )), filtered.length === 0 ? /* @__PURE__ */ (0, import_react.createElement)("tr", null, /* @__PURE__ */ (0, import_react.createElement)("td", { colSpan: 7, className: "pp-muted pp-table-empty" }, "\u6682\u65E0\u5386\u53F2\u8BB0\u5F55\uFF0C\u5728\u8C03\u8BD5\u9875\u53D1\u9001\u8BF7\u6C42\u540E\u81EA\u52A8\u8BB0\u5F55")) : null)))), detail ? /* @__PURE__ */ (0, import_react.createElement)("div", { className: "pp-pane" }, /* @__PURE__ */ (0, import_react.createElement)("div", { className: "pp-card-title" }, "\u8BE6\u60C5 \xB7 ", detail.id), /* @__PURE__ */ (0, import_react.createElement)("div", { className: "pp-toolbar-inline" }, /* @__PURE__ */ (0, import_react.createElement)("span", { className: "pp-meta" }, "\u72B6\u6001"), /* @__PURE__ */ (0, import_react.createElement)("span", { className: pillClass(statusTone(detail.status)) }, detail.status), /* @__PURE__ */ (0, import_react.createElement)("span", { className: "pp-meta" }, "\u8017\u65F6 ", detail.timeMs, " ms"), /* @__PURE__ */ (0, import_react.createElement)("span", { className: "pp-meta" }, "\u5927\u5C0F ", fmtSize(detail.bodySize)), /* @__PURE__ */ (0, import_react.createElement)("span", { className: "pp-toolbar-spacer" }), /* @__PURE__ */ (0, import_react.createElement)("button", { className: "pp-btn pp-btn-sm", onClick: () => replay(detail) }, "\u56DE\u586B\u5230\u8C03\u8BD5\u9875")), /* @__PURE__ */ (0, import_react.createElement)("div", { className: "pp-meta", style: { marginTop: "var(--sp-2)" } }, "\u8BF7\u6C42"), /* @__PURE__ */ (0, import_react.createElement)("pre", { className: "pp-pre pp-pre-scroll" }, JSON.stringify(detail.request || {}, null, 2)), /* @__PURE__ */ (0, import_react.createElement)("div", { className: "pp-meta", style: { marginTop: "var(--sp-2)" } }, "\u54CD\u5E94"), /* @__PURE__ */ (0, import_react.createElement)("pre", { className: "pp-pre pp-pre-scroll" }, JSON.stringify(detail.response || {}, null, 2))) : /* @__PURE__ */ (0, import_react.createElement)("div", { style: { marginTop: "var(--sp-3)" } }, /* @__PURE__ */ (0, import_react.createElement)(EmptyState, { text: "\u9009\u4E2D\u4E00\u884C\u67E5\u770B\u8BF7\u6C42\u4E0E\u54CD\u5E94\u8BE6\u60C5", hint: "\u70B9\u8868\u683C\u4EFB\u610F\u4E00\u884C\uFF0C\u6216\u5728\u300C\u64CD\u4F5C\u300D\u5217\u70B9\u300C\u8BE6\u60C5\u300D" }))))));
}

// src/client/pages/test.jsx
var import_react18 = __toESM(require("react"), 1);
(window.__postapiQueue = window.__postapiQueue || []).push(["test", TestPage]);
var OPS = ["eq", "neq", "gt", "lt", "contains", "notContains", "exists", "notExists", "regex"];
var SOURCES = ["status", "body", "header", "time"];
var MOCK_CASES = [
  {
    id: "tc_sample01",
    name: "\u8BA2\u5355\u5217\u8868\u8FD4\u56DE 200",
    endpointId: "ep_sample01",
    assertions: [{ source: "status", path: "", op: "eq", value: "200", message: "\u72B6\u6001\u7801\u5E94\u4E3A 200" }],
    extractors: [],
    lastResult: null
  },
  {
    id: "tc_sample02",
    name: "\u521B\u5EFA\u8BA2\u5355\u8FD4\u56DE orderId",
    endpointId: "ep_sample02",
    assertions: [{ source: "body", path: "data.orderId", op: "exists", value: "", message: "body \u5E94\u542B orderId" }],
    extractors: [{ name: "orderId", path: "data.orderId" }],
    lastResult: null
  }
];
var MOCK_SCENARIOS = [
  {
    id: "ts_sample01",
    name: "\u4E0B\u5355\u4E3B\u6D41\u7A0B",
    lastRun: null,
    steps: [
      { id: "stp_sample01", name: "\u521B\u5EFA\u8BA2\u5355", endpointId: "ep_sample02", override: {}, extract: [{ name: "orderId", path: "data.orderId" }] },
      { id: "stp_sample02", name: "\u67E5\u8BE2\u8BA2\u5355", endpointId: "ep_sample01", override: {}, extract: [] }
    ]
  }
];
var MOCK_ENDPOINTS = [
  { id: "ep_sample01", name: "\u67E5\u8BE2\u8BA2\u5355\u5217\u8868", method: "GET", url: "/api/v1/orders" },
  { id: "ep_sample02", name: "\u521B\u5EFA\u8BA2\u5355", method: "POST", url: "/api/v1/orders" }
];
function summarizeResult(res) {
  const results = res && Array.isArray(res.results) ? res.results : [];
  const steps = res && Array.isArray(res.steps) ? res.steps : [];
  const rows = results.length > 0 ? results : steps;
  const passedCount = rows.filter((r) => r && r.passed === true).length;
  return {
    passed: res && res.passed !== void 0 ? res.passed === true : passedCount === rows.length && rows.length > 0,
    total: rows.length,
    passedCount,
    failedCount: rows.length - passedCount,
    durationMs: res && res.durationMs !== void 0 ? res.durationMs : 0,
    error: res && res.error || "",
    rows
  };
}
function normalizeAssertions(list) {
  return (Array.isArray(list) ? list : []).filter((a) => a && typeof a === "object").map((a) => ({
    source: SOURCES.includes(a.source) ? a.source : "status",
    path: String(a.path || ""),
    op: OPS.includes(a.op) ? a.op : "eq",
    value: String(a.value === void 0 || a.value === null ? "" : a.value),
    message: String(a.message || "")
  }));
}
function normalizeExtractors(list) {
  return (Array.isArray(list) ? list : []).filter((x) => x && typeof x === "object").map((x) => ({ name: String(x.name || ""), path: String(x.path || "") }));
}
function casesOf(project) {
  const p = project && typeof project === "object" ? project : {};
  const settings = p.settings && typeof p.settings === "object" ? p.settings : {};
  const src = Array.isArray(settings.testCases) ? settings.testCases : Array.isArray(p.testCases) ? p.testCases : [];
  return src.filter((c) => c && typeof c === "object");
}
function scenariosOf(project) {
  const p = project && typeof project === "object" ? project : {};
  const settings = p.settings && typeof p.settings === "object" ? p.settings : {};
  const src = Array.isArray(settings.testScenarios) ? settings.testScenarios : Array.isArray(p.testScenarios) ? p.testScenarios : [];
  return src.filter((s) => s && typeof s === "object");
}
function errText9(err) {
  return err && err.message ? err.message : String(err);
}
function TestPage(props) {
  const rootRef = (0, import_react18.useRef)(null);
  const api = props && props.api || (typeof window !== "undefined" ? window.__postapiApi : void 0);
  const storage = api && api.storage;
  const [projects, setProjects] = (0, import_react18.useState)([]);
  const [projectId, setProjectId] = (0, import_react18.useState)("");
  const [project, setProject] = (0, import_react18.useState)(null);
  const [cases, setCases] = (0, import_react18.useState)([]);
  const [scenarios, setScenarios] = (0, import_react18.useState)([]);
  const [isMock, setIsMock] = (0, import_react18.useState)(true);
  const [error, setError] = (0, import_react18.useState)("");
  const [notice, setNotice] = (0, import_react18.useState)("");
  const [tab, setTab] = (0, import_react18.useState)("cases");
  const [activeCaseId, setActiveCaseId] = (0, import_react18.useState)("");
  const [activeScenarioId, setActiveScenarioId] = (0, import_react18.useState)("");
  const [result, setResult] = (0, import_react18.useState)(null);
  const [running, setRunning] = (0, import_react18.useState)(false);
  const [caseFilter, setCaseFilter] = (0, import_react18.useState)("");
  (0, import_react18.useEffect)(() => {
    applyTheme(rootRef.current);
  }, []);
  const applyMock = () => {
    setIsMock(true);
    setProjects([{ id: "test_sample_project", name: "\u793A\u4F8B\u9879\u76EE" }]);
    setProject({ endpoints: MOCK_ENDPOINTS });
    setCases(MOCK_CASES);
    setScenarios(MOCK_SCENARIOS);
    setActiveCaseId(MOCK_CASES[0].id);
    setActiveScenarioId(MOCK_SCENARIOS[0].id);
  };
  const loadProject = async (id) => {
    if (!storage || typeof storage.getProject !== "function") {
      applyMock();
      return;
    }
    if (!id) {
      setCases([]);
      setScenarios([]);
      return;
    }
    try {
      const loaded = await storage.getProject(id);
      if (!loaded) {
        setCases([]);
        setScenarios([]);
        return;
      }
      setProject(loaded);
      const cs = casesOf(loaded);
      const ss = scenariosOf(loaded);
      setCases(cs);
      setScenarios(ss);
      setActiveCaseId((prev) => cs.some((c) => c.id === prev) ? prev : cs[0] ? cs[0].id : "");
      setActiveScenarioId((prev) => ss.some((s) => s.id === prev) ? prev : ss[0] ? ss[0].id : "");
      setIsMock(false);
    } catch (err) {
      setError("\u52A0\u8F7D\u9879\u76EE\u5931\u8D25\uFF1A" + errText9(err));
    }
  };
  (0, import_react18.useEffect)(() => {
    const boot = async () => {
      if (!storage || typeof storage.listProjects !== "function") {
        applyMock();
        return;
      }
      try {
        const list = await storage.listProjects();
        if (Array.isArray(list) && list.length > 0) {
          setProjects(list);
          setProjectId(list[0].id);
          await loadProject(list[0].id);
          const query = props && props.route && typeof props.route.query === "string" ? props.route.query : "";
          if (query.includes("new=case")) addCase();
          if (query.includes("new=scenario")) {
            setTab("scenarios");
            addScenario();
          }
          return;
        }
        setIsMock(false);
      } catch (err) {
        setError("\u52A0\u8F7D\u9879\u76EE\u5217\u8868\u5931\u8D25\uFF1A" + errText9(err));
      }
    };
    boot();
  }, []);
  const endpoints = Array.isArray(project && project.endpoints) ? project.endpoints : [];
  const activeCase = cases.find((c) => c.id === activeCaseId) || null;
  const activeScenario = scenarios.find((s) => s.id === activeScenarioId) || null;
  const patchCase = (patch) => {
    setCases(cases.map((c) => c.id === activeCaseId ? { ...c, ...patch } : c));
    setNotice("");
  };
  const patchAssertion = (i, patch) => {
    const next = normalizeAssertions(activeCase && activeCase.assertions);
    next[i] = { ...next[i], ...patch };
    patchCase({ assertions: next });
  };
  const addAssertion = () => patchCase({
    assertions: normalizeAssertions(activeCase && activeCase.assertions).concat([{ source: "status", path: "", op: "eq", value: "", message: "" }])
  });
  const removeAssertion = (i) => patchCase({
    assertions: normalizeAssertions(activeCase && activeCase.assertions).filter((_, idx) => idx !== i)
  });
  const patchExtractor = (i, patch) => {
    const next = normalizeExtractors(activeCase && activeCase.extractors);
    next[i] = { ...next[i], ...patch };
    patchCase({ extractors: next });
  };
  const addExtractor = () => patchCase({
    extractors: normalizeExtractors(activeCase && activeCase.extractors).concat([{ name: "", path: "" }])
  });
  const removeExtractor = (i) => patchCase({
    extractors: normalizeExtractors(activeCase && activeCase.extractors).filter((_, idx) => idx !== i)
  });
  const newCase = () => {
    const id = "tc_" + Date.now().toString(36);
    const created = {
      id,
      name: "\u65B0\u7528\u4F8B",
      endpointId: endpoints[0] && endpoints[0].id || "",
      assertions: [],
      extractors: [],
      lastResult: null
    };
    setCases(cases.concat([created]));
    setActiveCaseId(id);
    setTab("cases");
    setResult(null);
    setNotice("\u5DF2\u65B0\u5EFA\u7528\u4F8B\uFF08\u70B9\u300C\u4FDD\u5B58\u7528\u4F8B\u4E0E\u573A\u666F\u300D\u843D\u76D8\uFF09");
  };
  const addCase = () => {
    const c = {
      id: "tc_" + Date.now().toString(36),
      name: "\u65B0\u7528\u4F8B",
      endpointId: endpoints[0] && endpoints[0].id || "",
      assertions: [],
      extractors: []
    };
    setCases(cases.concat([c]));
    setActiveCaseId(c.id);
    setResult(null);
    setNotice("\u5DF2\u65B0\u5EFA\u7528\u4F8B\uFF08\u672A\u4FDD\u5B58\uFF09\uFF1A\u70B9\u9875\u5934\u300C\u4FDD\u5B58\u7528\u4F8B\u4E0E\u573A\u666F\u300D\u843D\u76D8");
  };
  const addScenario = () => {
    const s = {
      id: "ts_" + Date.now().toString(36),
      name: "\u65B0\u573A\u666F",
      steps: []
    };
    setScenarios(scenarios.concat([s]));
    setActiveScenarioId(s.id);
    setResult(null);
    setNotice("\u5DF2\u65B0\u5EFA\u573A\u666F\uFF08\u672A\u4FDD\u5B58\uFF09\uFF1A\u70B9\u9875\u5934\u300C\u4FDD\u5B58\u7528\u4F8B\u4E0E\u573A\u666F\u300D\u843D\u76D8");
  };
  const patchScenario = (patch) => {
    setScenarios(scenarios.map((s) => s.id === activeScenarioId ? { ...s, ...patch } : s));
    setNotice("");
  };
  const patchStep = (i, patch) => {
    const steps = (activeScenario && Array.isArray(activeScenario.steps) ? activeScenario.steps : []).slice();
    steps[i] = { ...steps[i], ...patch };
    patchScenario({ steps });
  };
  const moveStep = (i, dir) => {
    const steps = (activeScenario && Array.isArray(activeScenario.steps) ? activeScenario.steps : []).slice();
    const j = i + dir;
    if (j < 0 || j >= steps.length) return;
    const tmp = steps[i];
    steps[i] = steps[j];
    steps[j] = tmp;
    patchScenario({ steps });
  };
  const addStep = () => {
    const steps = (activeScenario && Array.isArray(activeScenario.steps) ? activeScenario.steps : []).concat([
      { id: "stp_" + Date.now().toString(36), name: "\u65B0\u6B65\u9AA4", endpointId: endpoints[0] && endpoints[0].id || "", override: {}, extract: [] }
    ]);
    patchScenario({ steps });
  };
  const removeStep = (i) => {
    const steps = (activeScenario && Array.isArray(activeScenario.steps) ? activeScenario.steps : []).filter((_, idx) => idx !== i);
    patchScenario({ steps });
  };
  const newScenario = () => {
    const id = "ts_" + Date.now().toString(36);
    setScenarios(scenarios.concat([{ id, name: "\u65B0\u573A\u666F", steps: [], lastRun: null }]));
    setActiveScenarioId(id);
    setTab("scenarios");
    setResult(null);
    setNotice("\u5DF2\u65B0\u5EFA\u573A\u666F\uFF08\u70B9\u300C\u4FDD\u5B58\u7528\u4F8B\u4E0E\u573A\u666F\u300D\u843D\u76D8\uFF09");
  };
  const persist = async () => {
    if (!storage || typeof storage.saveProjectSettings !== "function") {
      setError("\u5F53\u524D\u6865\u672A\u63D0\u4F9B\u6301\u4E45\u5316\u5165\u53E3\uFF08saveProjectSettings\uFF09\uFF0C\u7528\u4F8B\u4E0E\u573A\u666F\u4EC5\u505C\u7559\u5728\u9875\u9762\u5185");
      return false;
    }
    setError("");
    setNotice("");
    try {
      await storage.saveProjectSettings(projectId, {
        ...project && project.settings || {},
        testCases: cases,
        testScenarios: scenarios
      });
      setNotice("\u5DF2\u4FDD\u5B58\u7528\u4F8B\u4E0E\u573A\u666F\uFF08\u843D\u5728 project.settings.testCases / testScenarios\uFF09");
      return true;
    } catch (err) {
      setError("\u4FDD\u5B58\u7528\u4F8B\u4E0E\u573A\u666F\u5931\u8D25\uFF1A" + errText9(err));
      return false;
    }
  };
  const runCase = async () => {
    if (!activeCase) {
      setError("\u8BF7\u5148\u5728\u5DE6\u4FA7\u9009\u4E00\u4E2A\u7528\u4F8B");
      return;
    }
    if (!api || !api.test || typeof api.test.runCase !== "function") {
      setError("\u5F53\u524D\u6865\u672A\u63D0\u4F9B api.test.runCase\uFF08\u5951\u7EA6 \xA75 POST /test/runCase\uFF09");
      return;
    }
    setRunning(true);
    setError("");
    setResult(null);
    try {
      const res = await api.test.runCase(projectId, activeCase.id);
      setResult({ kind: "case", name: activeCase.name, ...summarizeResult(res) });
    } catch (err) {
      setError("\u8FD0\u884C\u7528\u4F8B\u5931\u8D25\uFF1A" + errText9(err));
    } finally {
      setRunning(false);
    }
  };
  const runScenario = async () => {
    if (!activeScenario) {
      setError("\u8BF7\u5148\u5728\u5DE6\u4FA7\u9009\u4E00\u4E2A\u573A\u666F");
      return;
    }
    if (!api || !api.test || typeof api.test.runScenario !== "function") {
      setError("\u5F53\u524D\u6865\u672A\u63D0\u4F9B api.test.runScenario\uFF08\u5951\u7EA6 \xA75 POST /test/runScenario\uFF09");
      return;
    }
    setRunning(true);
    setError("");
    setResult(null);
    try {
      const res = await api.test.runScenario(projectId, activeScenario.id);
      setResult({ kind: "scenario", name: activeScenario.name, ...summarizeResult(res) });
    } catch (err) {
      setError("\u8FD0\u884C\u573A\u666F\u5931\u8D25\uFF1A" + errText9(err));
    } finally {
      setRunning(false);
    }
  };
  const caseAssertions = normalizeAssertions(activeCase && activeCase.assertions);
  const caseExtractors = normalizeExtractors(activeCase && activeCase.extractors);
  const boundEndpoint = endpoints.find((ep) => activeCase && ep.id === activeCase.endpointId) || null;
  const preSteps = Array.isArray(boundEndpoint && boundEndpoint.preProcessors) ? boundEndpoint.preProcessors : [];
  const resultPanel = (emptyHint) => /* @__PURE__ */ (0, import_react.createElement)("div", { className: "pp-pane" }, /* @__PURE__ */ (0, import_react.createElement)("div", { className: "pp-card-title" }, "\u8FD0\u884C\u7ED3\u679C"), result ? /* @__PURE__ */ (0, import_react.createElement)("div", null, /* @__PURE__ */ (0, import_react.createElement)("div", { className: "pp-toolbar-inline" }, /* @__PURE__ */ (0, import_react.createElement)("span", { className: result.passed ? "pp-pill pp-pill-ok" : "pp-pill pp-pill-bad" }, result.passed ? "\u901A\u8FC7" : "\u5931\u8D25"), /* @__PURE__ */ (0, import_react.createElement)("span", { className: "pp-meta" }, result.passedCount, "/", result.total), /* @__PURE__ */ (0, import_react.createElement)("span", { className: "pp-meta" }, result.durationMs, " ms"), /* @__PURE__ */ (0, import_react.createElement)("span", { className: "pp-meta" }, result.kind === "case" ? "\u5355\u63A5\u53E3\u7528\u4F8B" : "\u81EA\u52A8\u5316\u573A\u666F", " \xB7 ", result.name || "-")), result.error ? /* @__PURE__ */ (0, import_react.createElement)("div", { className: "pp-note pp-note-bad", style: { marginTop: "var(--sp-2)" } }, result.error) : null, /* @__PURE__ */ (0, import_react.createElement)("div", { className: "pp-list", style: { marginTop: "var(--sp-2)" } }, result.rows.map((r, i) => /* @__PURE__ */ (0, import_react.createElement)("div", { key: i, className: "pp-result-row" }, /* @__PURE__ */ (0, import_react.createElement)("span", { className: "pp-ellipsis" }, r.name || r.id || "-"), /* @__PURE__ */ (0, import_react.createElement)("span", { className: "pp-meta pp-ellipsis" }, r.error || "-"), /* @__PURE__ */ (0, import_react.createElement)("span", { className: r.passed ? "pp-pill pp-pill-ok" : "pp-pill pp-pill-bad" }, r.passed ? "\u901A\u8FC7" : "\u5931\u8D25"))), result.rows.length === 0 ? /* @__PURE__ */ (0, import_react.createElement)("div", { className: "pp-result-row pp-meta" }, "\u65E0\u65AD\u8A00\u7ED3\u679C") : null)) : /* @__PURE__ */ (0, import_react.createElement)(EmptyState, { text: emptyHint }));
  return /* @__PURE__ */ (0, import_react.createElement)("div", { className: "pp-scope pp-page-flush", "data-page": "test", ref: rootRef }, /* @__PURE__ */ (0, import_react.createElement)("div", { className: "pp-split" }, /* @__PURE__ */ (0, import_react.createElement)("nav", { className: "pp-panel", "aria-label": "\u7528\u4F8B\u4E0E\u573A\u666F" }, /* @__PURE__ */ (0, import_react.createElement)("div", { className: "pp-sider-title" }, /* @__PURE__ */ (0, import_react.createElement)("span", { className: "pp-sider-title-name" }, project && project.name || "\u9ED8\u8BA4\u9879\u76EE"), /* @__PURE__ */ (0, import_react.createElement)("span", { className: "pp-sider-title-tag" }, cases.length + scenarios.length, " \u4E2A\u7528\u4F8B")), /* @__PURE__ */ (0, import_react.createElement)("div", { className: "pp-sider-tree" }, /* @__PURE__ */ (0, import_react.createElement)("div", { className: "pp-sider-head" }, /* @__PURE__ */ (0, import_react.createElement)(
    "input",
    {
      className: "pp-input pp-input-sm",
      type: "search",
      placeholder: "\u641C\u7D22\u7528\u4F8B / \u573A\u666F",
      value: caseFilter,
      "aria-label": "\u641C\u7D22\u7528\u4F8B / \u573A\u666F",
      onChange: (e) => setCaseFilter(e.target.value)
    }
  ), /* @__PURE__ */ (0, import_react.createElement)("button", { className: "pp-btn pp-btn-sm pp-btn-primary", onClick: tab === "cases" ? newCase : newScenario }, "+ \u65B0\u5EFA")), /* @__PURE__ */ (0, import_react.createElement)("div", { className: "pp-tree" }, /* @__PURE__ */ (0, import_react.createElement)("div", { className: "pp-tree-group" }, "\u5355\u63A5\u53E3\u7528\u4F8B"), cases.filter((c) => !caseFilter.trim() || String(c.name || c.id).includes(caseFilter.trim())).map((c) => /* @__PURE__ */ (0, import_react.createElement)(
    "div",
    {
      key: c.id,
      className: "pp-tree-row",
      "data-active": tab === "cases" && c.id === activeCaseId ? "true" : "false",
      onClick: () => {
        setTab("cases");
        setActiveCaseId(c.id);
        setResult(null);
        setError("");
      }
    },
    /* @__PURE__ */ (0, import_react.createElement)("span", { className: "pp-ellipsis" }, c.name || c.id),
    /* @__PURE__ */ (0, import_react.createElement)("span", { className: "pp-tree-row-count" }, normalizeAssertions(c.assertions).length)
  )), /* @__PURE__ */ (0, import_react.createElement)("div", { className: "pp-tree-group" }, "\u81EA\u52A8\u5316\u573A\u666F"), scenarios.filter((s) => !caseFilter.trim() || String(s.name || s.id).includes(caseFilter.trim())).map((s) => /* @__PURE__ */ (0, import_react.createElement)(
    "div",
    {
      key: s.id,
      className: "pp-tree-row",
      "data-active": tab === "scenarios" && s.id === activeScenarioId ? "true" : "false",
      onClick: () => {
        setTab("scenarios");
        setActiveScenarioId(s.id);
        setResult(null);
        setError("");
      }
    },
    /* @__PURE__ */ (0, import_react.createElement)("span", { className: "pp-ellipsis" }, s.name || s.id),
    /* @__PURE__ */ (0, import_react.createElement)("span", { className: "pp-tree-row-count" }, (s.steps || []).length)
  ))), cases.length === 0 && scenarios.length === 0 ? /* @__PURE__ */ (0, import_react.createElement)(EmptyState, { text: "\u6682\u65E0\u7528\u4F8B\u4E0E\u573A\u666F", hint: "\u70B9\u4E0A\u65B9\u300C+ \u65B0\u5EFA\u300D\u521B\u5EFA\u7B2C\u4E00\u4E2A\u7528\u4F8B" }) : null)), /* @__PURE__ */ (0, import_react.createElement)("div", { className: "pp-pane", style: { padding: 0, minHeight: 0, overflow: "auto" } }, /* @__PURE__ */ (0, import_react.createElement)("div", { className: "pp-overview-head" }, /* @__PURE__ */ (0, import_react.createElement)("span", { className: "pp-overview-title" }, "\u81EA\u52A8\u5316\u6D4B\u8BD5"), /* @__PURE__ */ (0, import_react.createElement)("div", { className: "pp-overview-actions" }, /* @__PURE__ */ (0, import_react.createElement)("label", { className: "pp-meta" }, "\u9879\u76EE"), /* @__PURE__ */ (0, import_react.createElement)(
    "select",
    {
      className: "pp-select",
      value: projectId,
      onChange: (e) => {
        const v = e.target.value;
        setProjectId(v);
        loadProject(v);
      }
    },
    /* @__PURE__ */ (0, import_react.createElement)("option", { value: "" }, projects.length ? "\u8BF7\u9009\u62E9\u9879\u76EE" : "\u6682\u65E0\u9879\u76EE"),
    projects.map((p) => /* @__PURE__ */ (0, import_react.createElement)("option", { key: p.id, value: p.id }, p.name || p.id))
  ), /* @__PURE__ */ (0, import_react.createElement)("button", { className: "pp-btn", onClick: persist }, "\u4FDD\u5B58\u7528\u4F8B\u4E0E\u573A\u666F"))), /* @__PURE__ */ (0, import_react.createElement)("div", { className: "pp-overview-content" }, /* @__PURE__ */ (0, import_react.createElement)("div", { className: "pp-toolbar" }, /* @__PURE__ */ (0, import_react.createElement)("span", { className: "pp-meta" }, isMock ? "\u793A\u4F8B\u6570\u636E \u2014 api.storage \u4E0D\u53EF\u7528\uFF0C\u4EE5\u4E0B\u4E3A\u6587\u4EF6\u5185 mock" : "\u6570\u636E\u6765\u6E90\uFF1Aapi.storage.getProject\uFF08\u7528\u4F8B\u4E0E\u573A\u666F\u5B58 project.settings.testCases / testScenarios\uFF09\uFF1B\u8FD0\u884C\u8D70 api.test.runCase / runScenario"), /* @__PURE__ */ (0, import_react.createElement)("span", { className: "pp-toolbar-spacer" }), /* @__PURE__ */ (0, import_react.createElement)("span", { className: "pp-meta" }, cases.length, " \u4E2A\u5355\u63A5\u53E3\u7528\u4F8B \xB7 ", scenarios.length, " \u4E2A\u81EA\u52A8\u5316\u573A\u666F")), error ? /* @__PURE__ */ (0, import_react.createElement)("div", { className: "pp-note pp-note-bad" }, error) : null, notice ? /* @__PURE__ */ (0, import_react.createElement)("div", { className: "pp-note pp-note-ok" }, notice) : null, /* @__PURE__ */ (0, import_react.createElement)("div", { className: "pp-tabs pp-tabs-lg" }, /* @__PURE__ */ (0, import_react.createElement)("button", { className: "pp-tab", "data-active": tab === "cases" ? "true" : "false", onClick: () => {
    setTab("cases");
    setResult(null);
  } }, "\u6D4B\u8BD5\u7528\u4F8B"), /* @__PURE__ */ (0, import_react.createElement)("button", { className: "pp-tab", "data-active": tab === "scenarios" ? "true" : "false", onClick: () => {
    setTab("scenarios");
    setResult(null);
  } }, "\u6D4B\u8BD5\u573A\u666F")), /* @__PURE__ */ (0, import_react.createElement)("div", null, /* @__PURE__ */ (0, import_react.createElement)("div", { className: "pp-io-head" }, /* @__PURE__ */ (0, import_react.createElement)("span", { className: "pp-io-title" }, tab === "cases" ? "\u5355\u63A5\u53E3\u7528\u4F8B" : "\u81EA\u52A8\u5316\u573A\u666F"), /* @__PURE__ */ (0, import_react.createElement)("span", { className: "pp-meta" }, tab === "cases" ? "\u4E00\u4E2A\u63A5\u53E3 + \u4E00\u7EC4\u65AD\u8A00" : "\u6709\u5E8F\u6B65\u9AA4 + \u9010\u6B65\u63D0\u53D6\u53D8\u91CF")), tab === "cases" ? activeCase ? /* @__PURE__ */ (0, import_react.createElement)("div", null, /* @__PURE__ */ (0, import_react.createElement)("div", { className: "pp-form-grid", style: { marginBottom: "var(--sp-3)" } }, /* @__PURE__ */ (0, import_react.createElement)("label", { className: "pp-form-label" }, "\u540D\u79F0"), /* @__PURE__ */ (0, import_react.createElement)(
    "input",
    {
      className: "pp-input",
      value: activeCase.name || "",
      onChange: (e) => patchCase({ name: e.target.value })
    }
  ), /* @__PURE__ */ (0, import_react.createElement)("label", { className: "pp-form-label" }, "\u7ED1\u5B9A\u63A5\u53E3"), /* @__PURE__ */ (0, import_react.createElement)(
    "select",
    {
      className: "pp-select",
      value: activeCase.endpointId || "",
      onChange: (e) => patchCase({ endpointId: e.target.value })
    },
    /* @__PURE__ */ (0, import_react.createElement)("option", { value: "" }, "\uFF08\u672A\u7ED1\u5B9A\uFF09"),
    endpoints.map((ep) => /* @__PURE__ */ (0, import_react.createElement)("option", { key: ep.id, value: ep.id }, ep.method, " ", ep.url))
  )), /* @__PURE__ */ (0, import_react.createElement)("div", { className: "pp-card-title" }, "\u524D\u7F6E\u6B65\u9AA4"), /* @__PURE__ */ (0, import_react.createElement)("div", { className: "pp-list", style: { marginBottom: "var(--sp-3)" } }, preSteps.map((p, i) => /* @__PURE__ */ (0, import_react.createElement)("div", { key: p.id || i, className: "pp-result-row" }, /* @__PURE__ */ (0, import_react.createElement)("span", { className: "pp-meta" }, "\u6B65\u9AA4 ", i + 1), /* @__PURE__ */ (0, import_react.createElement)("span", { className: "pp-ellipsis" }, p.type || "script"), /* @__PURE__ */ (0, import_react.createElement)("span", { className: "pp-pill" }, p.enabled === false ? "\u5DF2\u7981\u7528" : "\u542F\u7528"))), preSteps.length === 0 ? /* @__PURE__ */ (0, import_react.createElement)("div", { className: "pp-result-row pp-meta" }, "\u672A\u7ED1\u5B9A\u63A5\u53E3\u524D\u7F6E\u811A\u672C\uFF1A\u524D\u7F6E\u6B65\u9AA4\u53D6\u81EA\u7ED1\u5B9A\u63A5\u53E3\u7684 preProcessors\uFF0C\u5728\u8C03\u8BD5\u9875\u300C\u524D\u7F6E\u64CD\u4F5C\u300D\u91CC\u7F16\u8F91") : null), /* @__PURE__ */ (0, import_react.createElement)("div", { className: "pp-card-title" }, "\u65AD\u8A00"), /* @__PURE__ */ (0, import_react.createElement)("div", { className: "pp-table-wrap" }, /* @__PURE__ */ (0, import_react.createElement)("table", { className: "pp-table pp-table-wide" }, /* @__PURE__ */ (0, import_react.createElement)("thead", null, /* @__PURE__ */ (0, import_react.createElement)("tr", null, /* @__PURE__ */ (0, import_react.createElement)("th", { style: { width: "var(--col-md)" } }, "\u6765\u6E90"), /* @__PURE__ */ (0, import_react.createElement)("th", null, "\u8DEF\u5F84"), /* @__PURE__ */ (0, import_react.createElement)("th", { style: { width: "var(--col-lg)" } }, "\u64CD\u4F5C"), /* @__PURE__ */ (0, import_react.createElement)("th", null, "\u671F\u671B\u503C"), /* @__PURE__ */ (0, import_react.createElement)("th", null, "\u8BF4\u660E"), /* @__PURE__ */ (0, import_react.createElement)("th", { style: { width: "var(--col-sm)" } }, "\u64CD\u4F5C"))), /* @__PURE__ */ (0, import_react.createElement)("tbody", null, caseAssertions.map((a, i) => /* @__PURE__ */ (0, import_react.createElement)("tr", { key: i }, /* @__PURE__ */ (0, import_react.createElement)("td", null, /* @__PURE__ */ (0, import_react.createElement)("select", { className: "pp-select pp-input-sm", value: a.source, onChange: (e) => patchAssertion(i, { source: e.target.value }) }, SOURCES.map((s) => /* @__PURE__ */ (0, import_react.createElement)("option", { key: s, value: s }, s)))), /* @__PURE__ */ (0, import_react.createElement)("td", null, /* @__PURE__ */ (0, import_react.createElement)(
    "input",
    {
      className: "pp-input pp-input-sm pp-input-mono",
      style: { width: "100%" },
      value: a.path,
      onChange: (e) => patchAssertion(i, { path: e.target.value })
    }
  )), /* @__PURE__ */ (0, import_react.createElement)("td", null, /* @__PURE__ */ (0, import_react.createElement)("select", { className: "pp-select pp-input-sm", value: a.op, onChange: (e) => patchAssertion(i, { op: e.target.value }) }, OPS.map((o) => /* @__PURE__ */ (0, import_react.createElement)("option", { key: o, value: o }, o)))), /* @__PURE__ */ (0, import_react.createElement)("td", null, /* @__PURE__ */ (0, import_react.createElement)(
    "input",
    {
      className: "pp-input pp-input-sm pp-input-mono",
      style: { width: "100%" },
      value: a.value,
      onChange: (e) => patchAssertion(i, { value: e.target.value })
    }
  )), /* @__PURE__ */ (0, import_react.createElement)("td", null, /* @__PURE__ */ (0, import_react.createElement)(
    "input",
    {
      className: "pp-input pp-input-sm",
      style: { width: "100%" },
      value: a.message,
      onChange: (e) => patchAssertion(i, { message: e.target.value })
    }
  )), /* @__PURE__ */ (0, import_react.createElement)("td", null, /* @__PURE__ */ (0, import_react.createElement)("button", { className: "pp-btn pp-btn-sm pp-btn-danger", onClick: () => removeAssertion(i) }, "\u5220\u9664")))), caseAssertions.length === 0 ? /* @__PURE__ */ (0, import_react.createElement)("tr", null, /* @__PURE__ */ (0, import_react.createElement)("td", { colSpan: 6, className: "pp-muted" }, "\u6682\u65E0\u65AD\u8A00")) : null))), /* @__PURE__ */ (0, import_react.createElement)("div", { className: "pp-card-title", style: { marginTop: "var(--sp-4)" } }, "\u63D0\u53D6\u53D8\u91CF"), /* @__PURE__ */ (0, import_react.createElement)("div", { className: "pp-table-wrap" }, /* @__PURE__ */ (0, import_react.createElement)("table", { className: "pp-table" }, /* @__PURE__ */ (0, import_react.createElement)("thead", null, /* @__PURE__ */ (0, import_react.createElement)("tr", null, /* @__PURE__ */ (0, import_react.createElement)("th", { style: { width: "var(--col-2xl)" } }, "\u53D8\u91CF\u540D"), /* @__PURE__ */ (0, import_react.createElement)("th", null, "\u63D0\u53D6\u8DEF\u5F84"), /* @__PURE__ */ (0, import_react.createElement)("th", { style: { width: "var(--col-sm)" } }, "\u64CD\u4F5C"))), /* @__PURE__ */ (0, import_react.createElement)("tbody", null, caseExtractors.map((x, i) => /* @__PURE__ */ (0, import_react.createElement)("tr", { key: i }, /* @__PURE__ */ (0, import_react.createElement)("td", null, /* @__PURE__ */ (0, import_react.createElement)(
    "input",
    {
      className: "pp-input pp-input-sm pp-input-mono",
      style: { width: "100%" },
      value: x.name,
      onChange: (e) => patchExtractor(i, { name: e.target.value })
    }
  )), /* @__PURE__ */ (0, import_react.createElement)("td", null, /* @__PURE__ */ (0, import_react.createElement)(
    "input",
    {
      className: "pp-input pp-input-sm pp-input-mono",
      style: { width: "100%" },
      value: x.path,
      onChange: (e) => patchExtractor(i, { path: e.target.value })
    }
  )), /* @__PURE__ */ (0, import_react.createElement)("td", null, /* @__PURE__ */ (0, import_react.createElement)("button", { className: "pp-btn pp-btn-sm pp-btn-danger", onClick: () => removeExtractor(i) }, "\u5220\u9664")))), caseExtractors.length === 0 ? /* @__PURE__ */ (0, import_react.createElement)("tr", null, /* @__PURE__ */ (0, import_react.createElement)("td", { colSpan: 3, className: "pp-muted" }, "\u6682\u65E0\u63D0\u53D6\u53D8\u91CF")) : null))), /* @__PURE__ */ (0, import_react.createElement)("div", { className: "pp-toolbar-inline", style: { marginTop: "var(--sp-3)" } }, /* @__PURE__ */ (0, import_react.createElement)("button", { className: "pp-btn", onClick: addAssertion }, "\u65B0\u589E\u65AD\u8A00"), /* @__PURE__ */ (0, import_react.createElement)("button", { className: "pp-btn", onClick: addExtractor }, "\u65B0\u589E\u63D0\u53D6\u53D8\u91CF"), /* @__PURE__ */ (0, import_react.createElement)("button", { className: "pp-btn pp-btn-primary", onClick: runCase, disabled: running }, "\u8FD0\u884C\u7528\u4F8B"))) : /* @__PURE__ */ (0, import_react.createElement)(EmptyState, { text: "\u9009\u62E9\u4E00\u4E2A\u7528\u4F8B", hint: "\u9009\u4E2D\u540E\u53EF\u7F16\u8F91\u65AD\u8A00\u5E76\u8FD0\u884C" }) : activeScenario ? /* @__PURE__ */ (0, import_react.createElement)("div", null, /* @__PURE__ */ (0, import_react.createElement)("div", { className: "pp-form-grid", style: { marginBottom: "var(--sp-3)" } }, /* @__PURE__ */ (0, import_react.createElement)("label", { className: "pp-form-label" }, "\u573A\u666F\u540D"), /* @__PURE__ */ (0, import_react.createElement)(
    "input",
    {
      className: "pp-input",
      value: activeScenario.name || "",
      onChange: (e) => patchScenario({ name: e.target.value })
    }
  )), /* @__PURE__ */ (0, import_react.createElement)("div", { className: "pp-card-title" }, "\u6B65\u9AA4\u7F16\u6392"), /* @__PURE__ */ (0, import_react.createElement)("div", { className: "pp-table-wrap" }, /* @__PURE__ */ (0, import_react.createElement)("table", { className: "pp-table pp-table-wide" }, /* @__PURE__ */ (0, import_react.createElement)("thead", null, /* @__PURE__ */ (0, import_react.createElement)("tr", null, /* @__PURE__ */ (0, import_react.createElement)("th", { style: { width: "var(--col-xs)" } }, "#"), /* @__PURE__ */ (0, import_react.createElement)("th", null, "\u6B65\u9AA4\u540D"), /* @__PURE__ */ (0, import_react.createElement)("th", null, "\u63A5\u53E3"), /* @__PURE__ */ (0, import_react.createElement)("th", { style: { width: "var(--col-lg)" } }, "\u64CD\u4F5C"))), /* @__PURE__ */ (0, import_react.createElement)("tbody", null, (activeScenario.steps || []).map((s, i) => /* @__PURE__ */ (0, import_react.createElement)("tr", { key: s.id || i }, /* @__PURE__ */ (0, import_react.createElement)("td", { className: "pp-meta" }, i + 1), /* @__PURE__ */ (0, import_react.createElement)("td", null, /* @__PURE__ */ (0, import_react.createElement)(
    "input",
    {
      className: "pp-input pp-input-sm",
      style: { width: "100%" },
      value: s.name || "",
      onChange: (e) => patchStep(i, { name: e.target.value })
    }
  )), /* @__PURE__ */ (0, import_react.createElement)("td", null, /* @__PURE__ */ (0, import_react.createElement)(
    "select",
    {
      className: "pp-select pp-input-sm",
      style: { width: "100%" },
      value: s.endpointId || "",
      onChange: (e) => patchStep(i, { endpointId: e.target.value })
    },
    /* @__PURE__ */ (0, import_react.createElement)("option", { value: "" }, "\uFF08\u672A\u7ED1\u5B9A\uFF09"),
    endpoints.map((ep) => /* @__PURE__ */ (0, import_react.createElement)("option", { key: ep.id, value: ep.id }, ep.method, " ", ep.url))
  ), s.endpointId ? /* @__PURE__ */ (0, import_react.createElement)("span", { className: "pp-method", "data-method": (endpoints.find((ep) => ep.id === s.endpointId) || {}).method || "GET" }, (endpoints.find((ep) => ep.id === s.endpointId) || {}).method || "GET") : null), /* @__PURE__ */ (0, import_react.createElement)("td", null, /* @__PURE__ */ (0, import_react.createElement)("button", { className: "pp-btn pp-btn-sm", onClick: () => moveStep(i, -1), title: "\u4E0A\u79FB" }, "\u2191"), " ", /* @__PURE__ */ (0, import_react.createElement)("button", { className: "pp-btn pp-btn-sm", onClick: () => moveStep(i, 1), title: "\u4E0B\u79FB" }, "\u2193"), " ", /* @__PURE__ */ (0, import_react.createElement)("button", { className: "pp-btn pp-btn-sm pp-btn-danger", onClick: () => removeStep(i), title: "\u5220\u9664" }, "\xD7")))), (activeScenario.steps || []).length === 0 ? /* @__PURE__ */ (0, import_react.createElement)("tr", null, /* @__PURE__ */ (0, import_react.createElement)("td", { colSpan: 4, className: "pp-muted" }, "\u6682\u65E0\u6B65\u9AA4")) : null))), /* @__PURE__ */ (0, import_react.createElement)("div", { className: "pp-toolbar-inline", style: { marginTop: "var(--sp-3)" } }, /* @__PURE__ */ (0, import_react.createElement)("button", { className: "pp-btn", onClick: addStep }, "\u6DFB\u52A0\u6B65\u9AA4"), /* @__PURE__ */ (0, import_react.createElement)("button", { className: "pp-btn pp-btn-primary", onClick: runScenario, disabled: running }, "\u8FD0\u884C\u573A\u666F"))) : /* @__PURE__ */ (0, import_react.createElement)(EmptyState, { text: "\u9009\u62E9\u4E00\u4E2A\u573A\u666F", hint: "\u9009\u4E2D\u540E\u53EF\u7F16\u6392\u6B65\u9AA4\u5E76\u8FD0\u884C" }), /* @__PURE__ */ (0, import_react.createElement)("div", { style: { marginTop: "var(--sp-4)" } }, resultPanel("\u5C1A\u672A\u8FD0\u884C")))))));
}

// src/client/pages/import.jsx
var import_react19 = __toESM(require("react"), 1);
(window.__postapiQueue = window.__postapiQueue || []).push(["import", ImportPage]);
var IO_TABS = [
  { id: "import", label: "\u5BFC\u5165" },
  { id: "export", label: "\u5BFC\u51FA" },
  { id: "codegen", label: "\u4EE3\u7801\u751F\u6210" }
];
var PH_OPENAPI = ["{", '  "openapi": "3.0.0",', '  "info": { "title": "\u793A\u4F8B", "version": "1.0.0" },', '  "paths": {}', "}"].join("\n");
var PH_POSTMAN = ["{", '  "info": { "name": "\u793A\u4F8B" },', '  "item": []', "}"].join("\n");
var PH_HAR = ["{", '  "log": { "version": "1.2", "entries": [] }', "}"].join("\n");
var PH_CURL = "curl -X GET 'https://api.example.com/pets' -H 'Accept: application/json'";
var PH_APIFOX = ["{", '  "name": "Apifox \u5BFC\u51FA\u7684\u9879\u76EE",', '  "apiCollection": [ { "type": "folder", "name": "\u76EE\u5F55", "items": [] } ],', '  "models": []', "}"].join("\n");
var PH_YAPI = ["{", '  "name": "YApi \u9879\u76EE",', '  "list": [ { "title": "\u63A5\u53E3", "path": "/api/x", "method": "GET" } ]', "}"].join("\n");
var IMPORT_KINDS = [
  { id: "openapi", label: "OpenAPI / Swagger", hint: "\u7C98\u8D34\u6216\u9009\u62E9 OpenAPI 3 / Swagger 2 JSON \u6587\u6863", placeholder: PH_OPENAPI, accept: ".json,.yaml,.yml" },
  { id: "postman", label: "Postman", hint: "\u7C98\u8D34\u6216\u9009\u62E9 Postman Collection v2.1 JSON", placeholder: PH_POSTMAN, accept: ".json" },
  { id: "apifox", label: "Apifox JSON", hint: "\u7C98\u8D34\u6216\u9009\u62E9 Apifox \u5BFC\u51FA\u7684\u9879\u76EE JSON\uFF08apiCollection / items \u6811\u4E0E models \u6A21\u578B\uFF09", placeholder: PH_APIFOX, accept: ".json" },
  { id: "yapi", label: "YApi", hint: "\u7C98\u8D34\u6216\u9009\u62E9 YApi \u6570\u636E\u7BA1\u7406\u5BFC\u51FA\u7684 JSON\uFF08list \u63A5\u53E3\u6570\u7EC4\uFF09", placeholder: PH_YAPI, accept: ".json" },
  { id: "har", label: "HAR", hint: "\u7C98\u8D34\u6216\u9009\u62E9\u6D4F\u89C8\u5668\u5BFC\u51FA\u7684 HAR JSON", placeholder: PH_HAR, accept: ".json,.har" },
  { id: "curl", label: "cURL", hint: "\u7C98\u8D34 cURL \u547D\u4EE4\uFF08\u53EF\u591A\u6761\uFF0C\u9010\u884C\uFF09", placeholder: PH_CURL, accept: ".txt,.sh" }
];
var EXPORT_KINDS = [
  { id: "openapi", label: "OpenAPI 3", hint: "\u6807\u51C6 OpenAPI 3.0 \u6587\u6863" },
  { id: "postman", label: "Postman", hint: "Postman Collection v2.1" },
  { id: "har", label: "HAR", hint: "HTTP Archive 1.2" },
  { id: "markdown", label: "Markdown", hint: "\u53EF\u8BFB\u6587\u6863" }
];
var LANGS = [
  { id: "curl", label: "cURL" },
  { id: "fetch", label: "JavaScript fetch" },
  { id: "axios", label: "JavaScript axios" },
  { id: "python", label: "Python requests" },
  { id: "go", label: "Go net/http" },
  { id: "java", label: "Java" },
  { id: "php", label: "PHP" },
  { id: "csharp", label: "C#" }
];
var MOCK_ENDPOINT = {
  id: "ep_sample01",
  name: "\u67E5\u8BE2\u8BA2\u5355\u5217\u8868",
  method: "GET",
  url: "https://api.example.test/api/v1/orders",
  params: [{ key: "page", value: "1", enabled: true }],
  headers: [{ key: "Accept", value: "application/json", enabled: true }],
  body: { type: "none", content: "" }
};
function resultText(value) {
  if (value === void 0 || value === null) return "";
  if (typeof value === "string") return value;
  try {
    return JSON.stringify(value, null, 2);
  } catch {
    return String(value);
  }
}
function importSummary(res) {
  const data = res && res.data !== void 0 ? res.data : res;
  if (!data || typeof data !== "object") return { endpoints: 0, folders: 0, schemas: 0 };
  const count = (v) => Array.isArray(v) ? v.length : 0;
  return {
    endpoints: count(data.endpoints),
    folders: count(data.folders),
    schemas: count(data.schemas)
  };
}
function errText10(err) {
  return err && err.message ? err.message : String(err);
}
function ImportPage(props) {
  const rootRef = (0, import_react19.useRef)(null);
  const api = props && props.api || (typeof window !== "undefined" ? window.__postapiApi : void 0);
  const storage = api && api.storage;
  const [projects, setProjects] = (0, import_react19.useState)([]);
  const [projectId, setProjectId] = (0, import_react19.useState)("");
  const [isMock, setIsMock] = (0, import_react19.useState)(true);
  const [error, setError] = (0, import_react19.useState)("");
  const [actionError, setActionError] = (0, import_react19.useState)("");
  const [notice, setNotice] = (0, import_react19.useState)("");
  const [ioTab, setIoTab] = (0, import_react19.useState)("import");
  const [importKind, setImportKind] = (0, import_react19.useState)("openapi");
  const [importText, setImportText] = (0, import_react19.useState)("");
  const [importOut, setImportOut] = (0, import_react19.useState)("");
  const [bundle, setBundle] = (0, import_react19.useState)(null);
  const [fileName, setFileName] = (0, import_react19.useState)("");
  const [exportKind, setExportKind] = (0, import_react19.useState)("openapi");
  const [exportOut, setExportOut] = (0, import_react19.useState)("");
  const [lang, setLang] = (0, import_react19.useState)("curl");
  const [codeOut, setCodeOut] = (0, import_react19.useState)("");
  const [busy, setBusy] = (0, import_react19.useState)(false);
  const [formatFilter, setFormatFilter] = (0, import_react19.useState)("");
  (0, import_react19.useEffect)(() => {
    applyTheme(rootRef.current);
  }, []);
  (0, import_react19.useEffect)(() => {
    const query = props && props.route && typeof props.route.query === "string" ? props.route.query : "";
    const m = /(?:^|&)kind=([^&]+)/.exec(query);
    if (!m) return;
    const kind = decodeURIComponent(m[1]);
    if (IMPORT_KINDS.some((k) => k.id === kind)) pickImportKind(kind);
  }, []);
  (0, import_react19.useEffect)(() => {
    const boot = async () => {
      if (!storage || typeof storage.listProjects !== "function") {
        setIsMock(true);
        return;
      }
      try {
        const list = await storage.listProjects();
        if (Array.isArray(list) && list.length > 0) {
          setProjects(list);
          setIsMock(false);
        } else {
          setIsMock(false);
        }
      } catch (err) {
        setError("\u52A0\u8F7D\u9879\u76EE\u5217\u8868\u5931\u8D25\uFF1A" + errText10(err));
      }
    };
    boot();
  }, []);
  const pickImportKind = (id) => {
    setImportKind(id);
    setImportOut("");
    setBundle(null);
    setFileName("");
    setError("");
    setActionError("");
    setNotice("");
  };
  const pickFile = (file) => {
    if (!file) return;
    const reader = typeof FileReader === "function" ? new FileReader() : null;
    if (!reader) {
      setError("\u5F53\u524D\u73AF\u5883\u4E0D\u652F\u6301\u8BFB\u53D6\u672C\u5730\u6587\u4EF6\uFF0C\u8BF7\u76F4\u63A5\u7C98\u8D34\u6587\u672C");
      return;
    }
    reader.onload = () => {
      setImportText(String(reader.result || ""));
      setFileName(file.name || "");
      setImportOut("");
      setBundle(null);
      setError("");
      setNotice("\u5DF2\u8F7D\u5165\u6587\u4EF6\uFF1A" + (file.name || "\u672A\u547D\u540D") + "\uFF0C\u70B9\u300C\u5F00\u59CB\u5BFC\u5165\u300D\u89E3\u6790");
    };
    reader.onerror = () => setError("\u8BFB\u53D6\u6587\u4EF6\u5931\u8D25\uFF1A" + errText10(reader.error));
    reader.readAsText(file);
  };
  const runImport = async () => {
    const fn = api && api.import && api.import[importKind];
    if (typeof fn !== "function") {
      setActionError("\u5F53\u524D\u6865\u672A\u63D0\u4F9B api.import." + importKind + "\uFF08\u5951\u7EA6 \xA75 POST /import/" + importKind + "\uFF09");
      return;
    }
    const raw = String(importText || "");
    if (!raw.trim()) {
      setActionError("\u5BFC\u5165\u5185\u5BB9\u4E3A\u7A7A");
      return;
    }
    let payload = raw;
    if (importKind !== "curl") {
      try {
        payload = JSON.parse(raw);
      } catch (err) {
        setActionError("\u5BFC\u5165\u5185\u5BB9\u4E0D\u662F\u5408\u6CD5 JSON\uFF1A" + errText10(err));
        return;
      }
    }
    setBusy(true);
    setActionError("");
    setImportOut("");
    setBundle(null);
    try {
      const res = await fn(payload);
      const summary2 = importSummary(res);
      setImportOut(resultText(res));
      setBundle(res && res.data !== void 0 ? res.data : res);
      setNotice("\u89E3\u6790\u5B8C\u6210\uFF1A\u63A5\u53E3 " + summary2.endpoints + " \u6761 / \u76EE\u5F55 " + summary2.folders + " \u4E2A / \u6A21\u578B " + summary2.schemas + " \u4E2A\uFF0C\u70B9\u300C\u4FDD\u5B58\u5230\u9879\u76EE\u300D\u5199\u5165\u5F53\u524D\u9879\u76EE");
    } catch (err) {
      setActionError("\u5BFC\u5165\u5931\u8D25\uFF1A" + errText10(err));
    } finally {
      setBusy(false);
    }
  };
  const saveImport = async () => {
    if (!bundle || typeof bundle !== "object") {
      setNotice("\u8FD8\u6CA1\u6709\u53EF\u4FDD\u5B58\u7684\u5BFC\u5165\u7ED3\u679C\uFF0C\u5148\u70B9\u300C\u5F00\u59CB\u5BFC\u5165\u300D");
      return;
    }
    if (!storage || typeof storage.importBundle !== "function") {
      setActionError("\u5F53\u524D\u6865\u672A\u63D0\u4F9B api.storage.importBundle\uFF08\u5951\u7EA6 \xA75 POST /storage/importBundle\uFF09");
      return;
    }
    if (!projectId) {
      setActionError("\u8BF7\u5148\u5728\u9875\u5934\u9009\u62E9\u76EE\u6807\u9879\u76EE");
      return;
    }
    setBusy(true);
    setActionError("");
    try {
      const res = await storage.importBundle(projectId, bundle);
      const written = res && typeof res === "object" ? res : {};
      const num = (v) => typeof v === "number" ? v : 0;
      setNotice("\u5DF2\u4FDD\u5B58\u5230\u9879\u76EE\uFF1A\u76EE\u5F55 " + num(written.folders) + " \u4E2A / \u63A5\u53E3 " + num(written.endpoints) + " \u4E2A / \u6A21\u578B " + num(written.schemas) + " \u4E2A");
    } catch (err) {
      setActionError("\u4FDD\u5B58\u5931\u8D25\uFF1A" + errText10(err));
    } finally {
      setBusy(false);
    }
  };
  const runExport = async (kind) => {
    const id = kind || exportKind;
    const fn = api && api.export && api.export[id];
    if (typeof fn !== "function") {
      setActionError("\u5F53\u524D\u6865\u672A\u63D0\u4F9B api.export." + id + "\uFF08\u5951\u7EA6 \xA75 POST /export/" + id + "\uFF09");
      return;
    }
    if (!storage || typeof storage.getProject !== "function") {
      setActionError("\u5BFC\u51FA\u9700\u8981\u5148\u8BFB\u53D6\u9879\u76EE\uFF1A\u5F53\u524D\u6865\u672A\u63D0\u4F9B api.storage.getProject");
      return;
    }
    setBusy(true);
    setActionError("");
    setExportOut("");
    try {
      const project = await storage.getProject(projectId);
      const res = await fn(project);
      setExportKind(id);
      setExportOut(resultText(res));
      setNotice("\u5BFC\u51FA\u5B8C\u6210\uFF1A" + id);
    } catch (err) {
      setActionError("\u5BFC\u51FA\u5931\u8D25\uFF1A" + errText10(err));
    } finally {
      setBusy(false);
    }
  };
  const runCodegen = async () => {
    if (!api || !api.codegen || typeof api.codegen.run !== "function") {
      setActionError("\u5F53\u524D\u6865\u672A\u63D0\u4F9B api.codegen.run\uFF08\u5951\u7EA6 \xA75 POST /codegen/run\uFF09");
      return;
    }
    setBusy(true);
    setActionError("");
    setCodeOut("");
    try {
      const res = await api.codegen.run({ endpoint: MOCK_ENDPOINT, lang });
      setCodeOut(resultText(res));
      setNotice("\u4EE3\u7801\u751F\u6210\u5B8C\u6210\uFF1A" + lang);
    } catch (err) {
      setActionError("\u4EE3\u7801\u751F\u6210\u5931\u8D25\uFF1A" + errText10(err));
    } finally {
      setBusy(false);
    }
  };
  const copy2 = async (text, label) => {
    if (!text) {
      setActionError("\u6CA1\u6709\u53EF\u590D\u5236\u7684\u5185\u5BB9\uFF08\u5148\u6267\u884C\u4E00\u6B21\uFF09");
      return;
    }
    try {
      if (typeof navigator !== "undefined" && navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(text);
        setNotice(label + "\u5DF2\u590D\u5236\u5230\u526A\u8D34\u677F");
      } else {
        setActionError("\u5F53\u524D\u73AF\u5883\u65E0\u526A\u8D34\u677F\u6743\u9650\uFF0C\u8BF7\u624B\u52A8\u9009\u4E2D\u4E0B\u65B9\u6587\u672C\u590D\u5236");
      }
    } catch (err) {
      setActionError("\u590D\u5236\u5931\u8D25\uFF1A" + errText10(err));
    }
  };
  const currentImport = IMPORT_KINDS.find((k) => k.id === importKind) || IMPORT_KINDS[0];
  const currentExport = EXPORT_KINDS.find((k) => k.id === exportKind) || EXPORT_KINDS[0];
  const currentLang = LANGS.find((l) => l.id === lang) || LANGS[0];
  const fmtKw = formatFilter.trim().toLowerCase();
  const keepFmt = (label) => !fmtKw || String(label).toLowerCase().includes(fmtKw);
  const kindList = ioTab === "export" ? EXPORT_KINDS : ioTab === "codegen" ? LANGS : IMPORT_KINDS;
  const projectName = (projects.find((p) => p.id === projectId) || {}).name || "\u9ED8\u8BA4\u9879\u76EE";
  const summary = bundle ? importSummary(bundle) : null;
  return /* @__PURE__ */ (0, import_react.createElement)("div", { className: "pp-scope pp-page-flush", "data-page": "import", ref: rootRef }, /* @__PURE__ */ (0, import_react.createElement)("div", { className: "pp-split" }, /* @__PURE__ */ (0, import_react.createElement)(
    "nav",
    {
      className: "pp-panel pp-io-side",
      "aria-label": ioTab === "export" ? "\u5BFC\u51FA\u683C\u5F0F" : ioTab === "codegen" ? "\u76EE\u6807\u8BED\u8A00" : "\u5BFC\u5165\u683C\u5F0F"
    },
    /* @__PURE__ */ (0, import_react.createElement)("div", { className: "pp-sider-title" }, /* @__PURE__ */ (0, import_react.createElement)("span", { className: "pp-sider-title-name" }, projectName), /* @__PURE__ */ (0, import_react.createElement)("span", { className: "pp-sider-title-tag" }, kindList.length, " \u4E2A\u683C\u5F0F")),
    /* @__PURE__ */ (0, import_react.createElement)("div", { className: "pp-sider-tree" }, /* @__PURE__ */ (0, import_react.createElement)("div", { className: "pp-sider-head" }, /* @__PURE__ */ (0, import_react.createElement)(
      "input",
      {
        className: "pp-input pp-input-sm",
        type: "search",
        value: formatFilter,
        placeholder: ioTab === "codegen" ? "\u641C\u7D22\u8BED\u8A00" : "\u641C\u7D22\u683C\u5F0F",
        "aria-label": ioTab === "codegen" ? "\u641C\u7D22\u8BED\u8A00" : "\u641C\u7D22\u683C\u5F0F",
        onChange: (e) => setFormatFilter(e.target.value)
      }
    )), ioTab === "import" ? /* @__PURE__ */ (0, import_react.createElement)(import_react.Fragment, null, /* @__PURE__ */ (0, import_react.createElement)("div", { className: "pp-io-side-title" }, "\u5BFC\u5165\u6765\u6E90"), IMPORT_KINDS.filter((k) => keepFmt(k.label)).map((k) => /* @__PURE__ */ (0, import_react.createElement)(
      "button",
      {
        key: k.id,
        className: "pp-io-item",
        "data-active": importKind === k.id ? "true" : "false",
        onClick: () => pickImportKind(k.id)
      },
      k.label
    ))) : null, ioTab === "export" ? /* @__PURE__ */ (0, import_react.createElement)(import_react.Fragment, null, /* @__PURE__ */ (0, import_react.createElement)("div", { className: "pp-io-side-title" }, "\u5BFC\u51FA\u683C\u5F0F"), EXPORT_KINDS.filter((k) => keepFmt(k.label)).map((k) => /* @__PURE__ */ (0, import_react.createElement)(
      "button",
      {
        key: k.id,
        className: "pp-io-item",
        "data-active": exportKind === k.id ? "true" : "false",
        onClick: () => setExportKind(k.id)
      },
      k.label
    ))) : null, ioTab === "codegen" ? /* @__PURE__ */ (0, import_react.createElement)(import_react.Fragment, null, /* @__PURE__ */ (0, import_react.createElement)("div", { className: "pp-io-side-title" }, "\u76EE\u6807\u8BED\u8A00"), LANGS.filter((l) => keepFmt(l.label)).map((l) => /* @__PURE__ */ (0, import_react.createElement)(
      "button",
      {
        key: l.id,
        className: "pp-io-item",
        "data-active": lang === l.id ? "true" : "false",
        onClick: () => setLang(l.id)
      },
      l.label
    ))) : null)
  ), /* @__PURE__ */ (0, import_react.createElement)("div", { className: "pp-pane", style: { padding: 0, minHeight: 0, overflow: "auto" } }, /* @__PURE__ */ (0, import_react.createElement)("div", { className: "pp-overview-head" }, /* @__PURE__ */ (0, import_react.createElement)("span", { className: "pp-overview-title" }, "\u5BFC\u5165\u5BFC\u51FA\u4E0E\u4EE3\u7801\u751F\u6210"), /* @__PURE__ */ (0, import_react.createElement)("div", { className: "pp-overview-actions" }, /* @__PURE__ */ (0, import_react.createElement)("label", { className: "pp-meta" }, "\u9879\u76EE"), /* @__PURE__ */ (0, import_react.createElement)("select", { className: "pp-select", value: projectId, onChange: (e) => setProjectId(e.target.value) }, /* @__PURE__ */ (0, import_react.createElement)("option", { value: "" }, projects.length ? "\u8BF7\u9009\u62E9\u9879\u76EE" : "\u6682\u65E0\u9879\u76EE"), projects.map((p) => /* @__PURE__ */ (0, import_react.createElement)("option", { key: p.id, value: p.id }, p.name || p.id))))), /* @__PURE__ */ (0, import_react.createElement)("div", { className: "pp-overview-content" }, /* @__PURE__ */ (0, import_react.createElement)("div", { className: "pp-toolbar" }, /* @__PURE__ */ (0, import_react.createElement)("span", { className: "pp-meta" }, isMock ? "\u793A\u4F8B\u6570\u636E \u2014 api \u6865\u4E0D\u53EF\u7528\uFF0C\u64CD\u4F5C\u6309\u94AE\u4F1A\u63D0\u793A\u7F3A\u5931\u7684\u65B9\u6CD5" : "\u6570\u636E\u6765\u6E90\uFF1Aapi.import / api.export / api.codegen / api.storage.importBundle"), /* @__PURE__ */ (0, import_react.createElement)("span", { className: "pp-toolbar-spacer" }), /* @__PURE__ */ (0, import_react.createElement)("span", { className: "pp-meta" }, projectId ? "\u76EE\u6807\u9879\u76EE\uFF1A" + projectId : "\u672A\u9009\u62E9\u76EE\u6807\u9879\u76EE")), error ? /* @__PURE__ */ (0, import_react.createElement)("div", { className: "pp-note pp-note-bad" }, error) : null, /* @__PURE__ */ (0, import_react.createElement)("div", { className: "pp-io-layout" }, /* @__PURE__ */ (0, import_react.createElement)("div", { className: "pp-tabs pp-tabs-lg" }, IO_TABS.map((t) => /* @__PURE__ */ (0, import_react.createElement)(
    "button",
    {
      key: t.id,
      className: "pp-tab",
      "data-active": ioTab === t.id ? "true" : "false",
      onClick: () => setIoTab(t.id)
    },
    t.label
  ))), /* @__PURE__ */ (0, import_react.createElement)("div", { className: "pp-io-body" }, /* @__PURE__ */ (0, import_react.createElement)("div", { className: "pp-io-main" }, ioTab === "import" ? /* @__PURE__ */ (0, import_react.createElement)(import_react.Fragment, null, /* @__PURE__ */ (0, import_react.createElement)("div", { className: "pp-io-head" }, /* @__PURE__ */ (0, import_react.createElement)("span", { className: "pp-io-title" }, currentImport.label), /* @__PURE__ */ (0, import_react.createElement)(
    "button",
    {
      className: "pp-btn pp-btn-sm",
      onClick: () => {
        setImportText("");
        setImportOut("");
        setBundle(null);
        setFileName("");
      },
      disabled: busy || !importText
    },
    "\u6E05\u7A7A"
  )), /* @__PURE__ */ (0, import_react.createElement)("div", { className: "pp-note" }, currentImport.hint), /* @__PURE__ */ (0, import_react.createElement)("div", { className: "pp-toolbar-inline", style: { marginTop: "var(--sp-2)" } }, /* @__PURE__ */ (0, import_react.createElement)("label", { className: "pp-meta" }, "\u9009\u62E9\u6587\u4EF6"), /* @__PURE__ */ (0, import_react.createElement)(
    "input",
    {
      className: "pp-input pp-input-sm",
      type: "file",
      accept: currentImport.accept,
      onChange: (e) => pickFile(e.target.files && e.target.files[0])
    }
  ), fileName ? /* @__PURE__ */ (0, import_react.createElement)("span", { className: "pp-meta pp-ellipsis" }, fileName) : null), /* @__PURE__ */ (0, import_react.createElement)(
    "textarea",
    {
      className: "pp-textarea pp-io-input",
      rows: 10,
      value: importText,
      placeholder: currentImport.placeholder,
      onChange: (e) => setImportText(e.target.value)
    }
  ), /* @__PURE__ */ (0, import_react.createElement)("div", { className: "pp-toolbar-inline" }, /* @__PURE__ */ (0, import_react.createElement)("button", { className: "pp-btn pp-btn-primary", onClick: runImport, disabled: busy }, "\u5F00\u59CB\u5BFC\u5165"), /* @__PURE__ */ (0, import_react.createElement)(
    "button",
    {
      className: "pp-btn",
      onClick: saveImport,
      disabled: busy || !bundle,
      title: bundle ? "" : "\u5148\u70B9\u300C\u5F00\u59CB\u5BFC\u5165\u300D\u89E3\u6790\u51FA\u7ED3\u679C\u540E\u53EF\u4FDD\u5B58"
    },
    "\u4FDD\u5B58\u5230\u9879\u76EE"
  ), /* @__PURE__ */ (0, import_react.createElement)("button", { className: "pp-btn", onClick: () => copy2(importOut, "\u5BFC\u5165\u7ED3\u679C"), disabled: !importOut }, "\u590D\u5236\u7ED3\u679C")), /* @__PURE__ */ (0, import_react.createElement)("div", { className: "pp-card", style: { marginTop: "var(--sp-3)" } }, /* @__PURE__ */ (0, import_react.createElement)("div", { className: "pp-card-title" }, "\u89E3\u6790\u9884\u89C8"), summary ? /* @__PURE__ */ (0, import_react.createElement)("div", { className: "pp-io-stats" }, /* @__PURE__ */ (0, import_react.createElement)("span", { className: "pp-pill pp-pill-ok" }, "\u5DF2\u89E3\u6790"), /* @__PURE__ */ (0, import_react.createElement)("span", { className: "pp-meta" }, "\u63A5\u53E3 ", summary.endpoints, " \u6761"), /* @__PURE__ */ (0, import_react.createElement)("span", { className: "pp-meta" }, "\u76EE\u5F55 ", summary.folders, " \u4E2A"), /* @__PURE__ */ (0, import_react.createElement)("span", { className: "pp-meta" }, "\u6A21\u578B ", summary.schemas, " \u4E2A")) : /* @__PURE__ */ (0, import_react.createElement)("p", { className: "pp-meta" }, "\u5C1A\u672A\u89E3\u6790\uFF1A\u70B9\u300C\u5F00\u59CB\u5BFC\u5165\u300D\u540E\u5728\u6B64\u663E\u793A\u63A5\u53E3 / \u76EE\u5F55 / \u6A21\u578B\u8BA1\u6570\u4E0E\u539F\u59CB\u8FD4\u56DE"), importOut ? /* @__PURE__ */ (0, import_react.createElement)("pre", { className: "pp-pre pp-pre-scroll pp-io-pre" }, importOut) : null)) : null, ioTab === "export" ? /* @__PURE__ */ (0, import_react.createElement)(import_react.Fragment, null, /* @__PURE__ */ (0, import_react.createElement)("div", { className: "pp-io-head" }, /* @__PURE__ */ (0, import_react.createElement)("span", { className: "pp-io-title" }, currentExport.label)), /* @__PURE__ */ (0, import_react.createElement)("div", { className: "pp-note" }, currentExport.hint, " \u2014 \u5BFC\u51FA\u8BFB\u53D6\u5F53\u524D\u9879\u76EE\u5BF9\u8C61\u540E\u4EA4\u7ED9 api.export\uFF0C\u7ED3\u679C\u53EF\u76F4\u63A5\u590D\u5236\u6216\u53E6\u5B58\u3002"), /* @__PURE__ */ (0, import_react.createElement)("div", { className: "pp-toolbar-inline" }, /* @__PURE__ */ (0, import_react.createElement)("button", { className: "pp-btn pp-btn-primary", onClick: () => runExport(exportKind), disabled: busy }, "\u5BFC\u51FA ", currentExport.label), /* @__PURE__ */ (0, import_react.createElement)("button", { className: "pp-btn", onClick: () => copy2(exportOut, "\u5BFC\u51FA\u7ED3\u679C"), disabled: !exportOut }, "\u590D\u5236\u7ED3\u679C")), /* @__PURE__ */ (0, import_react.createElement)("div", { className: "pp-meta", style: { marginTop: "var(--sp-2)" } }, "\u5F53\u524D\u9879\u76EE\uFF1A", projectId || "\uFF08\u672A\u9009\u62E9\uFF09", " \xB7 \u683C\u5F0F\uFF1A", exportKind), exportOut ? /* @__PURE__ */ (0, import_react.createElement)("pre", { className: "pp-pre pp-pre-scroll pp-io-pre" }, exportOut) : null) : null, ioTab === "codegen" ? /* @__PURE__ */ (0, import_react.createElement)(import_react.Fragment, null, /* @__PURE__ */ (0, import_react.createElement)("div", { className: "pp-io-head" }, /* @__PURE__ */ (0, import_react.createElement)("span", { className: "pp-io-title" }, currentLang.label)), /* @__PURE__ */ (0, import_react.createElement)("div", { className: "pp-note" }, "\u4EE5\u793A\u4F8B\u63A5\u53E3\u751F\u6210\u76EE\u6807\u8BED\u8A00\u4EE3\u7801\uFF0C\u7ED3\u679C\u53EF\u590D\u5236\uFF1B\u53EF\u5148\u5230\u300C\u8C03\u8BD5\u300D\u9875\u9A8C\u8BC1\u63A5\u53E3\u3002"), /* @__PURE__ */ (0, import_react.createElement)("div", { className: "pp-io-sample" }, /* @__PURE__ */ (0, import_react.createElement)("span", { className: "pp-meta" }, "\u793A\u4F8B\u63A5\u53E3"), /* @__PURE__ */ (0, import_react.createElement)("span", { className: "pp-method", "data-method": MOCK_ENDPOINT.method }, MOCK_ENDPOINT.method), /* @__PURE__ */ (0, import_react.createElement)("span", { className: "pp-mono pp-ellipsis" }, MOCK_ENDPOINT.url)), /* @__PURE__ */ (0, import_react.createElement)("div", { className: "pp-toolbar-inline" }, /* @__PURE__ */ (0, import_react.createElement)("button", { className: "pp-btn pp-btn-primary", onClick: runCodegen, disabled: busy }, "\u751F\u6210\u4EE3\u7801"), /* @__PURE__ */ (0, import_react.createElement)("button", { className: "pp-btn", onClick: () => copy2(codeOut, "\u751F\u6210\u4EE3\u7801"), disabled: !codeOut }, "\u590D\u5236\u4EE3\u7801")), codeOut ? /* @__PURE__ */ (0, import_react.createElement)("pre", { className: "pp-pre pp-pre-scroll pp-io-pre" }, codeOut) : null) : null, /* @__PURE__ */ (0, import_react.createElement)("div", { className: "pp-io-status" }, actionError ? /* @__PURE__ */ (0, import_react.createElement)("p", { className: "pp-error-text" }, actionError) : null, notice ? /* @__PURE__ */ (0, import_react.createElement)("div", { className: "pp-note pp-note-ok" }, notice) : null))))))));
}

// src/client/pages/flow.jsx
var import_react21 = __toESM(require("react"), 1);

// src/client/pages/sequence.jsx
var import_react20 = require("react");
var ACTOR_GAP = 150;
var MIN_W = 480;
var MAX_W = 960;
var MARGIN_X = 64;
var ACTOR_W = 132;
var ACTOR_H = 36;
var TOP_Y = 40;
var LIFELINE_TOP = TOP_Y + ACTOR_H;
var MSG_START = 108;
var MSG_GAP = 32;
var NOTE_GAP = 24;
var ACT_W = 8;
var FRAME_PAD_X = 40;
var FRAME_PAD_TOP = 22;
var FRAME_PAD_BOTTOM = 24;
var BOTTOM_PAD = 28;
var LEGEND_H = 44;
var INK = "var(--fg)";
var MUTED = "var(--fg-secondary)";
var ACCENT = "var(--accent)";
var PAPER = "var(--bg-app)";
var FONT_SANS = "var(--font-sans)";
var FONT_MONO = "var(--font-mono)";
function collectActors(steps) {
  const actors = [];
  for (const s of steps) {
    for (const name of [s.actor, s.target]) {
      if (name && !actors.includes(name)) actors.push(name);
    }
  }
  return actors;
}
function sequenceWidth(n) {
  if (n <= 1) return MIN_W;
  return Math.max(MIN_W, Math.min(MAX_W, MARGIN_X * 2 + (n - 1) * ACTOR_GAP));
}
function centerX(i, n, width) {
  if (n <= 1) return width / 2;
  return MARGIN_X + i * (width - 2 * MARGIN_X) / (n - 1);
}
function layoutSequence(steps) {
  const actors = collectActors(steps);
  const width = sequenceWidth(actors.length);
  const centers = actors.map((_, i) => centerX(i, actors.length, width));
  const idxOf = (name) => actors.indexOf(name);
  const rows = [];
  let y = MSG_START;
  for (const step of steps) {
    rows.push({ step, y });
    y += step.action === "note" ? NOTE_GAP : MSG_GAP;
    if (step.guard) y += 16;
    if (step.divider) y += 16;
  }
  const contentBottom = rows.length ? rows[rows.length - 1].y + 20 : MSG_START;
  const frames = [];
  let open = null;
  rows.forEach((row, i) => {
    const s = row.step;
    if (s.op === "alt" || s.op === "opt") {
      if (open) frames.push(closeFrame(open, i - 1));
      open = { op: s.op, startIdx: i, guards: [], dividers: [] };
    }
    if (open) {
      if (s.guard) open.guards.push({ text: s.guard, y: row.y - (s.divider ? 32 : 16) });
      if (s.divider) open.dividers.push(row.y - 8);
    }
  });
  if (open) frames.push(closeFrame(open, rows.length - 1));
  function closeFrame(frame, endIdx) {
    const from = rows[frame.startIdx].y;
    const to = rows[endIdx].y;
    const participants = /* @__PURE__ */ new Set();
    for (let i = frame.startIdx; i <= endIdx; i++) {
      const s = rows[i].step;
      if (s.actor) participants.add(s.actor);
      if (s.target) participants.add(s.target);
    }
    const idxs = [...participants].map(idxOf).filter((i) => i >= 0);
    const left = Math.min(...idxs);
    const right = Math.max(...idxs);
    const x = centers[left] - FRAME_PAD_X;
    const w = centers[right] - centers[left] + FRAME_PAD_X * 2;
    return {
      op: frame.op,
      guards: frame.guards,
      dividers: frame.dividers,
      x,
      y: from - FRAME_PAD_TOP,
      w,
      h: to - from + FRAME_PAD_TOP + FRAME_PAD_BOTTOM
    };
  }
  const activations = [];
  rows.forEach((row, i) => {
    const s = row.step;
    if (s.action !== "call" || !s.target) return;
    let endY = rows[rows.length - 1].y;
    for (let j = i + 1; j < rows.length; j++) {
      const r = rows[j].step;
      if (r.action === "return" && r.actor === s.target) {
        endY = rows[j].y;
        break;
      }
    }
    activations.push({ cx: centers[idxOf(s.target)], fromY: row.y, toY: endY });
  });
  const height = contentBottom + BOTTOM_PAD + LEGEND_H;
  return { actors, centers, idxOf, rows, frames, activations, width, height, lifelineBottom: contentBottom + 8 };
}
function exportSequenceSvg(svgEl, filename = "flow-sequence.svg") {
  if (!svgEl) return;
  const clone = svgEl.cloneNode(true);
  clone.setAttribute("xmlns", "http://www.w3.org/2000/svg");
  const cs = typeof getComputedStyle === "function" ? getComputedStyle(svgEl) : null;
  const raw = new XMLSerializer().serializeToString(clone);
  const resolved = cs ? raw.replace(/var\((--[\w-]+)\)/g, (_, name) => cs.getPropertyValue(name).trim() || "currentColor") : raw;
  const blob = new Blob([resolved], { type: "image/svg+xml;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
}
function msgLabel(row) {
  const s = row.step;
  if (s.action === "note") return s.message || "";
  return (s.message || "").toUpperCase();
}
function maskWidth(text) {
  return Math.max(24, Math.round(text.length * 6 + 12));
}
function SequenceDiagram({ steps, idPrefix = "flow-seq", title = "\u65F6\u5E8F\u56FE", desc = "\u63A5\u53E3\u8C03\u7528\u65F6\u5E8F", svgRef: externalSvgRef, activeIndex = -1, onSelectRow }) {
  const innerRef = (0, import_react20.useRef)(null);
  const svgRef = externalSvgRef || innerRef;
  if (!steps || steps.length === 0) return null;
  const L = layoutSequence(steps);
  const { actors, centers, idxOf, rows, frames, activations, width, height, lifelineBottom } = L;
  const aId = idPrefix + "-title";
  const dId = idPrefix + "-desc";
  const markers = /* @__PURE__ */ (0, import_react.createElement)("defs", null, /* @__PURE__ */ (0, import_react.createElement)("marker", { id: idPrefix + "-arrow", markerWidth: "8", markerHeight: "6", refX: "7", refY: "3", orient: "auto" }, /* @__PURE__ */ (0, import_react.createElement)("polygon", { points: "0 0, 8 3, 0 6", fill: MUTED })), /* @__PURE__ */ (0, import_react.createElement)("marker", { id: idPrefix + "-arrow-accent", markerWidth: "8", markerHeight: "6", refX: "7", refY: "3", orient: "auto" }, /* @__PURE__ */ (0, import_react.createElement)("polygon", { points: "0 0, 8 3, 0 6", fill: ACCENT })));
  const lifelines = actors.map((name, i) => /* @__PURE__ */ (0, import_react.createElement)(
    "line",
    {
      key: "ll-" + name,
      x1: centers[i],
      y1: LIFELINE_TOP,
      x2: centers[i],
      y2: lifelineBottom,
      stroke: INK,
      strokeOpacity: "0.2",
      strokeWidth: "1",
      strokeDasharray: "3,3"
    }
  ));
  const acts = activations.map((a, i) => /* @__PURE__ */ (0, import_react.createElement)(
    "rect",
    {
      key: "act-" + i,
      x: a.cx - ACT_W / 2,
      y: a.fromY,
      width: ACT_W,
      height: Math.max(a.toY - a.fromY, 16),
      fill: INK,
      fillOpacity: "0.06",
      stroke: MUTED,
      strokeWidth: "0.8"
    }
  ));
  const highlightBands = rows.map((row, i) => {
    if (i !== activeIndex) return null;
    return /* @__PURE__ */ (0, import_react.createElement)("g", { key: "hl-" + i, pointerEvents: "none" }, /* @__PURE__ */ (0, import_react.createElement)(
      "rect",
      {
        x: 8,
        y: row.y - 14,
        width: width - 16,
        height: 28,
        rx: "4",
        fill: ACCENT,
        fillOpacity: "0.08"
      }
    ), /* @__PURE__ */ (0, import_react.createElement)("circle", { cx: MARGIN_X - 32, cy: row.y, r: "8", fill: ACCENT }), /* @__PURE__ */ (0, import_react.createElement)(
      "text",
      {
        x: MARGIN_X - 32,
        y: row.y + 3,
        fill: "var(--fg-on-accent)",
        fontSize: "var(--fs-chart)",
        fontFamily: FONT_MONO,
        textAnchor: "middle"
      },
      i + 1
    ));
  });
  const messages = rows.map((row, i) => {
    const s = row.step;
    const y = row.y;
    const isActive = i === activeIndex;
    if (s.action === "note") {
      const cx = centers[idxOf(s.actor)] ?? width / 2;
      const nw = Math.max(120, maskWidth((s.message || "").toUpperCase()) + 16);
      return /* @__PURE__ */ (0, import_react.createElement)("g", { key: "m-" + i }, /* @__PURE__ */ (0, import_react.createElement)(
        "rect",
        {
          x: cx - nw / 2,
          y: y - 12,
          width: nw,
          height: 20,
          rx: "4",
          fill: PAPER,
          stroke: INK,
          strokeOpacity: "0.22",
          strokeWidth: "1"
        }
      ), /* @__PURE__ */ (0, import_react.createElement)(
        "text",
        {
          x: cx,
          y: y + 2,
          fill: MUTED,
          fontSize: "var(--fs-chart)",
          fontFamily: FONT_MONO,
          textAnchor: "middle",
          letterSpacing: "0.04em"
        },
        (s.message || "").toUpperCase()
      ));
    }
    if (s.action === "self") {
      const cx = centers[idxOf(s.actor)] ?? width / 2;
      const label2 = msgLabel(row);
      return /* @__PURE__ */ (0, import_react.createElement)("g", { key: "m-" + i }, /* @__PURE__ */ (0, import_react.createElement)(
        "path",
        {
          d: `M ${cx} ${y} h 28 v 20 h -28`,
          fill: "none",
          stroke: MUTED,
          strokeWidth: "1",
          markerEnd: `url(#${idPrefix}-arrow)`
        }
      ), /* @__PURE__ */ (0, import_react.createElement)("rect", { x: cx + 36, y: y - 6, width: maskWidth(label2), height: 12, rx: "2", fill: PAPER }), /* @__PURE__ */ (0, import_react.createElement)(
        "text",
        {
          x: cx + 36 + maskWidth(label2) / 2,
          y: y + 3,
          fill: MUTED,
          fontSize: "var(--fs-chart)",
          fontFamily: FONT_MONO,
          textAnchor: "middle",
          letterSpacing: "0.06em"
        },
        label2
      ));
    }
    const from = centers[idxOf(s.actor)];
    const to = centers[idxOf(s.target)];
    if (from == null || to == null || from === to) return null;
    const left = Math.min(from, to);
    const right = Math.max(from, to);
    const x1 = from < to ? from + ACT_W / 2 : from - ACT_W / 2;
    const x2 = from < to ? to - ACT_W / 2 : to + ACT_W / 2;
    const isReturn = s.action === "return";
    const headline = s.headline === true || isActive;
    const stroke = headline ? ACCENT : MUTED;
    const marker = headline ? idPrefix + "-arrow-accent" : idPrefix + "-arrow";
    const label = msgLabel(row);
    const mw = maskWidth(label);
    return /* @__PURE__ */ (0, import_react.createElement)("g", { key: "m-" + i }, /* @__PURE__ */ (0, import_react.createElement)(
      "line",
      {
        x1,
        y1: y,
        x2,
        y2: y,
        stroke,
        strokeWidth: isActive ? 2 : 1,
        strokeDasharray: isReturn && !headline ? "5,4" : void 0,
        markerEnd: `url(#${marker})`
      }
    ), /* @__PURE__ */ (0, import_react.createElement)("rect", { x: (left + right) / 2 - mw / 2, y: y - 20, width: mw, height: 12, rx: "2", fill: PAPER }), /* @__PURE__ */ (0, import_react.createElement)(
      "text",
      {
        x: (left + right) / 2,
        y: y - 11,
        fill: isActive ? ACCENT : MUTED,
        fontWeight: isActive ? 600 : void 0,
        fontSize: "var(--fs-chart)",
        fontFamily: FONT_MONO,
        textAnchor: "middle",
        letterSpacing: "0.06em"
      },
      label
    ));
  });
  const hitAreas = onSelectRow ? rows.map((row, i) => /* @__PURE__ */ (0, import_react.createElement)(
    "rect",
    {
      key: "hit-" + i,
      x: MARGIN_X - 48,
      y: row.y - 14,
      width: width - MARGIN_X * 2 + 96,
      height: 28,
      fill: "transparent",
      style: { cursor: "pointer" },
      onClick: () => onSelectRow(i)
    }
  )) : null;
  const frameEls = frames.map((f, i) => /* @__PURE__ */ (0, import_react.createElement)("g", { key: "f-" + i }, /* @__PURE__ */ (0, import_react.createElement)(
    "rect",
    {
      x: f.x,
      y: f.y,
      width: f.w,
      height: f.h,
      rx: "4",
      fill: INK,
      fillOpacity: "0.02",
      stroke: INK,
      strokeOpacity: "0.22",
      strokeWidth: "1"
    }
  ), /* @__PURE__ */ (0, import_react.createElement)(
    "rect",
    {
      x: f.x,
      y: f.y,
      width: "40",
      height: "16",
      rx: "2",
      fill: PAPER,
      stroke: INK,
      strokeOpacity: "0.22",
      strokeWidth: "1"
    }
  ), /* @__PURE__ */ (0, import_react.createElement)(
    "text",
    {
      x: f.x + 20,
      y: f.y + 12,
      fill: MUTED,
      fontSize: "var(--fs-chart)",
      fontFamily: FONT_MONO,
      textAnchor: "middle",
      letterSpacing: "0.12em"
    },
    f.op.toUpperCase()
  ), f.guards.map((g, gi) => /* @__PURE__ */ (0, import_react.createElement)("g", { key: "g-" + gi }, /* @__PURE__ */ (0, import_react.createElement)(
    "rect",
    {
      x: f.x + 8,
      y: g.y - 11,
      width: Math.max(40, g.text.length * 6 + 12),
      height: 14,
      rx: "2",
      fill: PAPER,
      fillOpacity: "0.92"
    }
  ), /* @__PURE__ */ (0, import_react.createElement)(
    "text",
    {
      x: f.x + 12,
      y: g.y,
      fill: MUTED,
      fontSize: "var(--fs-chart)",
      fontFamily: FONT_MONO,
      letterSpacing: "0.04em"
    },
    g.text
  ))), f.dividers.map((dy, di) => /* @__PURE__ */ (0, import_react.createElement)(
    "line",
    {
      key: "d-" + di,
      x1: f.x + 8,
      y1: dy,
      x2: f.x + f.w - 8,
      y2: dy,
      stroke: INK,
      strokeOpacity: "0.2",
      strokeWidth: "1",
      strokeDasharray: "4,3"
    }
  ))));
  const actorBoxes = actors.map((name, i) => /* @__PURE__ */ (0, import_react.createElement)("g", { key: "a-" + name }, /* @__PURE__ */ (0, import_react.createElement)(
    "rect",
    {
      x: centers[i] - ACTOR_W / 2,
      y: TOP_Y,
      width: ACTOR_W,
      height: ACTOR_H,
      rx: "6",
      fill: PAPER,
      stroke: INK,
      strokeWidth: "1"
    }
  ), /* @__PURE__ */ (0, import_react.createElement)(
    "text",
    {
      x: centers[i],
      y: TOP_Y + 23,
      fill: INK,
      fontSize: "var(--fs-12)",
      fontWeight: "600",
      fontFamily: FONT_SANS,
      textAnchor: "middle"
    },
    name
  )));
  const legendY = height - LEGEND_H + 8;
  const legendItems = [
    { text: "SOLID = CALL", fill: MUTED },
    { text: "DASHED = RETURN", fill: MUTED },
    { text: "ACCENT = HEADLINE", fill: ACCENT },
    { text: "FRAME = BRANCH", fill: MUTED }
  ];
  const legendCols = width >= 640 ? 4 : 3;
  const legendStep = Math.round((width - MARGIN_X * 2 - 80) / legendCols);
  const legend = /* @__PURE__ */ (0, import_react.createElement)("g", null, /* @__PURE__ */ (0, import_react.createElement)(
    "line",
    {
      x1: MARGIN_X,
      y1: legendY - 8,
      x2: width - MARGIN_X,
      y2: legendY - 8,
      stroke: INK,
      strokeOpacity: "0.1",
      strokeWidth: "0.8"
    }
  ), /* @__PURE__ */ (0, import_react.createElement)(
    "text",
    {
      x: MARGIN_X,
      y: legendY + 8,
      fill: MUTED,
      fontSize: "var(--fs-chart)",
      fontFamily: FONT_MONO,
      letterSpacing: "0.14em"
    },
    "LEGEND"
  ), legendItems.slice(0, legendCols).map((item, i) => /* @__PURE__ */ (0, import_react.createElement)(
    "text",
    {
      key: item.text,
      x: MARGIN_X + 80 + i * legendStep,
      y: legendY + 8,
      fill: item.fill,
      fontSize: "var(--fs-chart)",
      fontFamily: FONT_MONO
    },
    item.text
  )));
  return /* @__PURE__ */ (0, import_react.createElement)(
    "svg",
    {
      ref: svgRef,
      viewBox: `0 0 ${width} ${height}`,
      role: "img",
      "aria-labelledby": `${aId} ${dId}`,
      style: { width: "100%", height: "auto", display: "block" }
    },
    /* @__PURE__ */ (0, import_react.createElement)("title", { id: aId }, title),
    /* @__PURE__ */ (0, import_react.createElement)("desc", { id: dId }, desc),
    markers,
    highlightBands,
    frameEls,
    lifelines,
    acts,
    messages,
    actorBoxes,
    hitAreas,
    legend
  );
}

// src/client/pages/flow.jsx
(window.__postapiQueue = window.__postapiQueue || []).push(["flow", FlowPage]);
var ACTIONS2 = ["call", "return", "self", "note"];
var ACTION_LABEL = { call: "\u8C03\u7528", return: "\u8FD4\u56DE", self: "\u81EA\u8C03\u7528", note: "\u5907\u6CE8" };
function collectActors2(steps) {
  const out = [];
  for (const s of Array.isArray(steps) ? steps : []) {
    for (const name of [s.actor, s.target]) {
      if (name && !out.includes(name)) out.push(name);
    }
  }
  return out;
}
var DEFAULT_STEPS = [
  { actor: "\u9875\u9762", action: "call", target: "Storage", message: "loadProject", note: "" },
  { actor: "Storage", action: "return", target: "\u9875\u9762", message: "project", note: "" },
  { actor: "\u9875\u9762", action: "call", target: "Request", message: "send", note: "" },
  { actor: "Request", action: "call", target: "Server", message: "GET /users", note: "" },
  { actor: "Server", action: "return", target: "Request", message: "200 OK", note: "", headline: true },
  { actor: "Request", action: "self", target: "", message: "serialize body", note: "" },
  { actor: "Request", action: "return", target: "\u9875\u9762", message: "result", note: "" },
  { actor: "\u9875\u9762", action: "self", target: "", message: "render doc", note: "", op: "alt", guard: "[status 2xx]" },
  { actor: "\u9875\u9762", action: "self", target: "", message: "toast error", note: "", divider: true, guard: "[else]" }
];
var DRAFT_KEY3 = "postapi.flow.draft";
function normalizeSteps(steps) {
  return (Array.isArray(steps) ? steps : []).filter((s) => s && typeof s === "object").map((s) => {
    const out = {
      actor: String(s.actor || ""),
      action: ACTIONS2.includes(s.action) ? s.action : "call",
      target: String(s.target || ""),
      message: String(s.message || ""),
      note: String(s.note || "")
    };
    if (s.op === "alt" || s.op === "opt") out.op = s.op;
    if (s.guard) out.guard = String(s.guard);
    if (s.divider === true) out.divider = true;
    if (s.headline === true) out.headline = true;
    return out;
  });
}
function flowPayload(name, steps) {
  return { name: String(name || ""), steps: normalizeSteps(steps) };
}
function loadDraft() {
  try {
    const raw = typeof localStorage !== "undefined" ? localStorage.getItem(DRAFT_KEY3) : null;
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) && parsed.length > 0 ? normalizeSteps(parsed) : null;
  } catch {
    return null;
  }
}
function saveDraft(steps) {
  try {
    localStorage.setItem(DRAFT_KEY3, JSON.stringify(normalizeSteps(steps)));
  } catch {
  }
}
function errText11(err) {
  return err && err.message ? err.message : String(err);
}
function FlowPage(props) {
  const rootRef = (0, import_react21.useRef)(null);
  const svgRef = (0, import_react21.useRef)(null);
  const api = props && props.api || (typeof window !== "undefined" ? window.__postapiApi : void 0);
  const storage = api && api.storage;
  const [projects, setProjects] = (0, import_react21.useState)([]);
  const [projectId, setProjectId] = (0, import_react21.useState)("");
  const [flowName, setFlowName] = (0, import_react21.useState)("");
  const [steps, setSteps] = (0, import_react21.useState)([]);
  const [isMock, setIsMock] = (0, import_react21.useState)(true);
  const [error, setError] = (0, import_react21.useState)("");
  const [notice, setNotice] = (0, import_react21.useState)("");
  const [activeIdx, setActiveIdx] = (0, import_react21.useState)(0);
  const [stepFilter, setStepFilter] = (0, import_react21.useState)("");
  const [pendingDel, setPendingDel] = (0, import_react21.useState)(false);
  const pickStep = (idx) => {
    setActiveIdx(idx);
    setPendingDel(false);
  };
  (0, import_react21.useEffect)(() => {
    applyTheme(rootRef.current);
    saveDraft(steps);
  }, [steps]);
  const applyMock = () => {
    setIsMock(true);
    setProjects([{ id: "flow_sample_project", name: "\u793A\u4F8B\u9879\u76EE" }]);
    setSteps(loadDraft() || DEFAULT_STEPS);
    setFlowName("\u793A\u4F8B\u65F6\u5E8F");
    setActiveIdx(0);
  };
  const loadProject = async (id) => {
    if (!storage || typeof storage.getProject !== "function") {
      applyMock();
      return;
    }
    if (!id) {
      setSteps([]);
      return;
    }
    try {
      const loaded = await storage.getProject(id);
      const flow = loaded && loaded.flow;
      if (flow && Array.isArray(flow.steps) && flow.steps.length > 0) {
        setSteps(normalizeSteps(flow.steps));
        setFlowName(flow.name || "");
        setActiveIdx(0);
        setIsMock(false);
      } else {
        setSteps([]);
        setFlowName("");
        setActiveIdx(0);
        setIsMock(false);
      }
    } catch (err) {
      setError("\u52A0\u8F7D\u9879\u76EE\u5931\u8D25\uFF1A" + errText11(err));
    }
  };
  (0, import_react21.useEffect)(() => {
    const boot = async () => {
      if (!storage || typeof storage.listProjects !== "function") {
        applyMock();
        return;
      }
      try {
        const list = await storage.listProjects();
        if (Array.isArray(list) && list.length > 0) {
          setProjects(list);
          setProjectId(list[0].id);
          await loadProject(list[0].id);
          return;
        }
        setIsMock(false);
      } catch (err) {
        setError("\u52A0\u8F7D\u9879\u76EE\u5217\u8868\u5931\u8D25\uFF1A" + errText11(err));
      }
    };
    boot();
  }, []);
  const overBudget = steps.length > 9;
  const update = (i, patch) => {
    setSteps(steps.map((s, idx) => idx === i ? { ...s, ...patch } : s));
    setNotice("");
  };
  const move = (i, dir) => {
    const j = i + dir;
    if (j < 0 || j >= steps.length) return;
    const next = steps.slice();
    const tmp = next[i];
    next[i] = next[j];
    next[j] = tmp;
    setSteps(next);
    setNotice("");
  };
  const remove = (i) => {
    setSteps(steps.filter((_, idx) => idx !== i));
    setNotice("");
  };
  const add = () => {
    const actors2 = collectActors2(steps);
    setSteps(steps.concat([{
      actor: actors2[0] || "\u9875\u9762",
      action: "call",
      target: actors2[1] || "Storage",
      message: "",
      note: ""
    }]));
    setActiveIdx(steps.length);
    setNotice("");
  };
  const persist = async () => {
    if (!storage || typeof storage.saveFlow !== "function") {
      setError("\u5F53\u524D\u6865\u672A\u63D0\u4F9B api.storage.saveFlow\uFF0C\u7F16\u6392\u7ED3\u679C\u4EC5\u4FDD\u5B58\u5728\u672C\u5730\u8349\u7A3F\uFF08" + DRAFT_KEY3 + "\uFF09");
      return;
    }
    setError("");
    setNotice("");
    try {
      const payload = flowPayload(flowName, steps);
      await storage.saveFlow(projectId, payload);
      setNotice("\u5DF2\u4FDD\u5B58\u6D41\u7A0B\u56FE\uFF1A" + (payload.name || "\u672A\u547D\u540D") + "\uFF08" + payload.steps.length + " \u6B65\uFF09");
    } catch (err) {
      setError("\u4FDD\u5B58\u6D41\u7A0B\u56FE\u5931\u8D25\uFF1A" + errText11(err));
    }
  };
  const copyJson = async () => {
    const text = JSON.stringify(flowPayload(flowName, steps), null, 2);
    if (typeof navigator !== "undefined" && navigator.clipboard && navigator.clipboard.writeText) {
      try {
        await navigator.clipboard.writeText(text);
        setNotice("flow JSON \u5DF2\u590D\u5236");
        return;
      } catch (err) {
        setError("\u590D\u5236\u5931\u8D25\uFF1A" + errText11(err));
        return;
      }
    }
    setError("\u5F53\u524D\u73AF\u5883\u65E0\u526A\u8D34\u677F\u6743\u9650\uFF0C\u8BF7\u624B\u52A8\u590D\u5236 JSON");
  };
  const exportSvg = () => exportSequenceSvg(svgRef.current, "flow-sequence.svg");
  const active = steps[activeIdx] || null;
  const actors = collectActors2(steps);
  return /* @__PURE__ */ (0, import_react.createElement)("div", { className: "pp-scope pp-page-flush", "data-page": "flow", ref: rootRef }, /* @__PURE__ */ (0, import_react.createElement)("div", { className: "pp-split" }, /* @__PURE__ */ (0, import_react.createElement)("nav", { className: "pp-panel pp-flow-side", "aria-label": "\u6B65\u9AA4\u5217\u8868" }, /* @__PURE__ */ (0, import_react.createElement)("div", { className: "pp-sider-title" }, /* @__PURE__ */ (0, import_react.createElement)("span", { className: "pp-sider-title-name" }, flowName || "\u672A\u547D\u540D\u573A\u666F"), /* @__PURE__ */ (0, import_react.createElement)("span", { className: "pp-sider-title-tag" }, steps.length, " \u6B65")), /* @__PURE__ */ (0, import_react.createElement)("div", { className: "pp-sider-tree" }, /* @__PURE__ */ (0, import_react.createElement)("div", { className: "pp-sider-head" }, /* @__PURE__ */ (0, import_react.createElement)(
    "input",
    {
      className: "pp-input pp-input-sm",
      placeholder: "\u641C\u7D22\u6B65\u9AA4",
      value: stepFilter,
      onChange: (e) => setStepFilter(e.target.value)
    }
  ), /* @__PURE__ */ (0, import_react.createElement)("button", { className: "pp-btn pp-btn-sm pp-btn-primary", onClick: add }, "+ \u6DFB\u52A0")), /* @__PURE__ */ (0, import_react.createElement)("div", { className: "pp-flow-steps" }, steps.map((s, i) => {
    const kw = stepFilter.trim();
    if (kw && !String(s.message || "").includes(kw) && !String(s.actor || "").includes(kw)) return null;
    return /* @__PURE__ */ (0, import_react.createElement)(
      "div",
      {
        key: i,
        className: "pp-flow-step",
        "data-active": i === activeIdx ? "true" : "false",
        onClick: () => pickStep(i)
      },
      /* @__PURE__ */ (0, import_react.createElement)("span", { className: "pp-flow-step-no" }, i + 1),
      /* @__PURE__ */ (0, import_react.createElement)("div", { className: "pp-flow-step-body" }, /* @__PURE__ */ (0, import_react.createElement)("span", { className: "pp-ellipsis pp-flow-step-name" }, s.actor || "\u2014", " \u2192 ", s.target || "\u2014"), /* @__PURE__ */ (0, import_react.createElement)("span", { className: "pp-ellipsis pp-flow-step-msg" }, s.message || "\uFF08\u7A7A\u6D88\u606F\uFF09")),
      /* @__PURE__ */ (0, import_react.createElement)("span", { className: "pp-flow-step-act" }, s.action)
    );
  }), steps.length === 0 ? /* @__PURE__ */ (0, import_react.createElement)(EmptyState, { text: "\u6682\u65E0\u6B65\u9AA4", hint: "\u70B9\u4E0A\u65B9\u300C+ \u6DFB\u52A0\u300D\u5F00\u59CB\u7F16\u6392" }) : null))), /* @__PURE__ */ (0, import_react.createElement)("div", { className: "pp-pane", style: { padding: 0, minHeight: 0, overflow: "auto" } }, /* @__PURE__ */ (0, import_react.createElement)("div", { className: "pp-overview-head" }, /* @__PURE__ */ (0, import_react.createElement)("span", { className: "pp-overview-title" }, "\u6D41\u7A0B\u56FE"), /* @__PURE__ */ (0, import_react.createElement)("div", { className: "pp-overview-actions" }, /* @__PURE__ */ (0, import_react.createElement)(
    "select",
    {
      className: "pp-select pp-input-sm",
      value: projectId,
      onChange: (e) => {
        const v = e.target.value;
        setProjectId(v);
        loadProject(v);
      }
    },
    /* @__PURE__ */ (0, import_react.createElement)("option", { value: "" }, projects.length ? "\u8BF7\u9009\u62E9\u9879\u76EE" : "\u6682\u65E0\u9879\u76EE"),
    projects.map((p) => /* @__PURE__ */ (0, import_react.createElement)("option", { key: p.id, value: p.id }, p.name || p.id))
  ), /* @__PURE__ */ (0, import_react.createElement)("span", { className: "pp-pill" }, steps.length, " \u6B65 \xB7 ", actors.length, " \u53C2\u4E0E\u65B9"), /* @__PURE__ */ (0, import_react.createElement)("button", { className: "pp-btn pp-btn-primary", onClick: persist }, "\u4FDD\u5B58\u5230\u9879\u76EE"))), /* @__PURE__ */ (0, import_react.createElement)("div", { className: "pp-overview-content" }, /* @__PURE__ */ (0, import_react.createElement)("div", { className: "pp-toolbar" }, /* @__PURE__ */ (0, import_react.createElement)(
    "input",
    {
      className: "pp-input pp-input-sm pp-flow-name",
      value: flowName,
      placeholder: "\u573A\u666F\u540D\uFF08\u5982\uFF1A\u4E0B\u5355\u4E3B\u6D41\u7A0B\uFF09",
      onChange: (e) => {
        setFlowName(e.target.value);
        setNotice("");
      }
    }
  ), /* @__PURE__ */ (0, import_react.createElement)("span", { className: "pp-toolbar-spacer" }), /* @__PURE__ */ (0, import_react.createElement)("button", { className: "pp-btn pp-btn-sm", onClick: exportSvg }, "\u5BFC\u51FA SVG"), /* @__PURE__ */ (0, import_react.createElement)("button", { className: "pp-btn pp-btn-sm", onClick: copyJson }, "\u590D\u5236 JSON")), /* @__PURE__ */ (0, import_react.createElement)("div", { className: "pp-meta pp-flow-source" }, isMock ? "\u793A\u4F8B\u6570\u636E \u2014 api.storage \u4E0D\u53EF\u7528\uFF0C\u4EE5\u4E0B\u6B65\u9AA4\u4E3A\u6587\u4EF6\u5185 mock\uFF0C\u7F16\u6392\u7ED3\u679C\u4EC5\u5B58\u672C\u5730\u8349\u7A3F\uFF08" + DRAFT_KEY3 + "\uFF09" : "\u6570\u636E\u6765\u6E90\uFF1Aapi.storage\uFF08getProject / saveFlow\uFF09"), error ? /* @__PURE__ */ (0, import_react.createElement)("div", { className: "pp-note pp-note-bad" }, error) : null, notice ? /* @__PURE__ */ (0, import_react.createElement)("div", { className: "pp-note pp-note-ok" }, notice) : null, overBudget && /* @__PURE__ */ (0, import_react.createElement)("div", { className: "pp-split-hint" }, "\u5F53\u524D ", steps.length, " \u6B65\uFF0C\u8D85\u8FC7 9 \u6B65\u5BC6\u5EA6\u9884\u7B97\uFF084/10\uFF09\u2014\u2014\u5EFA\u8BAE\u62C6\u5206\u4E3A\u300C\u4E3B\u6D41\u7A0B\u300D\u4E0E\u300C\u5206\u652F/\u5F02\u5E38\u300D\u4E24\u5F20\u56FE"), /* @__PURE__ */ (0, import_react.createElement)("div", { className: "pp-flow-layout" }, /* @__PURE__ */ (0, import_react.createElement)("div", { className: "pp-flow-main" }, /* @__PURE__ */ (0, import_react.createElement)("div", { className: "pp-seq-wrap" }, steps.length > 0 ? /* @__PURE__ */ (0, import_react.createElement)(
    SequenceDiagram,
    {
      steps,
      svgRef,
      idPrefix: "flow-page-seq",
      title: flowName || "\u63A5\u53E3\u8C03\u8BD5\u65F6\u5E8F",
      desc: "\u9875\u9762\u7ECF Storage \u8F7D\u5165\u9879\u76EE\u3001Request \u53D1\u8D77 HTTP \u8C03\u7528\uFF0C\u5E76\u6309\u54CD\u5E94\u72B6\u6001\u6E32\u67D3\u6216\u63D0\u793A\u9519\u8BEF\u7684\u65F6\u5E8F\u56FE",
      activeIndex: activeIdx,
      onSelectRow: pickStep
    }
  ) : /* @__PURE__ */ (0, import_react.createElement)(EmptyState, { text: "\u6682\u65E0\u53EF\u6E32\u67D3\u7684\u65F6\u5E8F", hint: "\u6DFB\u52A0\u6B65\u9AA4\u540E\u81EA\u52A8\u751F\u6210" })), active ? /* @__PURE__ */ (0, import_react.createElement)("div", { className: "pp-flow-props" }, /* @__PURE__ */ (0, import_react.createElement)("div", { className: "pp-card-title" }, "\u6B65\u9AA4 ", activeIdx + 1), /* @__PURE__ */ (0, import_react.createElement)("div", { className: "pp-flow-prop-grid" }, /* @__PURE__ */ (0, import_react.createElement)("label", { className: "pp-form-label" }, "\u53D1\u8D77\u65B9"), /* @__PURE__ */ (0, import_react.createElement)(
    "input",
    {
      className: "pp-input",
      value: active.actor,
      list: "pp-flow-actors",
      onChange: (e) => update(activeIdx, { actor: e.target.value })
    }
  ), /* @__PURE__ */ (0, import_react.createElement)("label", { className: "pp-form-label" }, "\u52A8\u4F5C"), /* @__PURE__ */ (0, import_react.createElement)(
    "select",
    {
      className: "pp-select",
      value: active.action,
      onChange: (e) => update(activeIdx, { action: e.target.value })
    },
    ACTIONS2.map((a) => /* @__PURE__ */ (0, import_react.createElement)("option", { key: a, value: a }, ACTION_LABEL[a] || a))
  ), /* @__PURE__ */ (0, import_react.createElement)("label", { className: "pp-form-label" }, "\u63A5\u6536\u65B9"), /* @__PURE__ */ (0, import_react.createElement)(
    "input",
    {
      className: "pp-input",
      value: active.target || "",
      list: "pp-flow-actors",
      onChange: (e) => update(activeIdx, { target: e.target.value })
    }
  ), /* @__PURE__ */ (0, import_react.createElement)("label", { className: "pp-form-label" }, "\u6D88\u606F"), /* @__PURE__ */ (0, import_react.createElement)(
    "input",
    {
      className: "pp-input pp-input-mono",
      value: active.message || "",
      onChange: (e) => update(activeIdx, { message: e.target.value })
    }
  ), /* @__PURE__ */ (0, import_react.createElement)("label", { className: "pp-form-label" }, "\u5907\u6CE8"), /* @__PURE__ */ (0, import_react.createElement)(
    "input",
    {
      className: "pp-input",
      value: active.note || "",
      onChange: (e) => update(activeIdx, { note: e.target.value })
    }
  ), /* @__PURE__ */ (0, import_react.createElement)("label", { className: "pp-form-label" }, "\u5206\u652F"), /* @__PURE__ */ (0, import_react.createElement)("div", { className: "pp-flow-prop-row" }, /* @__PURE__ */ (0, import_react.createElement)(
    "select",
    {
      className: "pp-select",
      value: active.op || "",
      onChange: (e) => update(activeIdx, { op: e.target.value || void 0 })
    },
    /* @__PURE__ */ (0, import_react.createElement)("option", { value: "" }, "\uFF08\u65E0\uFF09"),
    /* @__PURE__ */ (0, import_react.createElement)("option", { value: "alt" }, "alt \u6761\u4EF6\u5206\u652F"),
    /* @__PURE__ */ (0, import_react.createElement)("option", { value: "opt" }, "opt \u53EF\u9009\u7247\u6BB5")
  ), /* @__PURE__ */ (0, import_react.createElement)(
    "input",
    {
      className: "pp-input pp-input-mono",
      value: active.guard || "",
      placeholder: "[\u6761\u4EF6]",
      onChange: (e) => update(activeIdx, { guard: e.target.value || void 0 })
    }
  ))), /* @__PURE__ */ (0, import_react.createElement)("div", { className: "pp-toolbar-inline", style: { marginTop: "var(--sp-3)" } }, /* @__PURE__ */ (0, import_react.createElement)("label", { className: "pp-env-check" }, /* @__PURE__ */ (0, import_react.createElement)(
    "input",
    {
      type: "checkbox",
      checked: active.headline === true,
      onChange: (e) => update(activeIdx, { headline: e.target.checked || void 0 })
    }
  ), /* @__PURE__ */ (0, import_react.createElement)("span", null, "\u4E3B\u8272\u9AD8\u4EAE")), /* @__PURE__ */ (0, import_react.createElement)("label", { className: "pp-env-check" }, /* @__PURE__ */ (0, import_react.createElement)(
    "input",
    {
      type: "checkbox",
      checked: active.divider === true,
      onChange: (e) => update(activeIdx, { divider: e.target.checked || void 0 })
    }
  ), /* @__PURE__ */ (0, import_react.createElement)("span", null, "\u5206\u9694\u7EBF")), /* @__PURE__ */ (0, import_react.createElement)("span", { className: "pp-toolbar-spacer" }), /* @__PURE__ */ (0, import_react.createElement)("button", { className: "pp-btn pp-btn-sm", onClick: () => move(activeIdx, -1), disabled: activeIdx === 0 }, "\u2191 \u4E0A\u79FB"), /* @__PURE__ */ (0, import_react.createElement)("button", { className: "pp-btn pp-btn-sm", onClick: () => move(activeIdx, 1), disabled: activeIdx === steps.length - 1 }, "\u2193 \u4E0B\u79FB"), /* @__PURE__ */ (0, import_react.createElement)(
    "button",
    {
      className: "pp-btn pp-btn-sm pp-btn-ghost pp-btn-danger",
      title: pendingDel ? "\u518D\u6B21\u70B9\u51FB\u786E\u8BA4\u5220\u9664\u8BE5\u6B65\u9AA4" : "\u5220\u9664\u6B65\u9AA4\uFF08\u672C\u5730\u8349\u7A3F\u81EA\u52A8\u4FDD\u5B58\uFF0C\u8BEF\u5220\u53EF\u64A4\u9500\u7F16\u6392\u540E\u91CD\u5B58\uFF09",
      onClick: () => {
        if (!pendingDel) {
          setPendingDel(true);
          return;
        }
        setPendingDel(false);
        remove(activeIdx);
        setActiveIdx(Math.max(0, activeIdx - 1));
      }
    },
    pendingDel ? "\u786E\u8BA4\u5220\u9664" : "\u5220\u9664"
  )), /* @__PURE__ */ (0, import_react.createElement)("datalist", { id: "pp-flow-actors" }, actors.map((a) => /* @__PURE__ */ (0, import_react.createElement)("option", { key: a, value: a })))) : /* @__PURE__ */ (0, import_react.createElement)("div", { className: "pp-flow-props" }, /* @__PURE__ */ (0, import_react.createElement)(EmptyState, { text: "\u672A\u9009\u4E2D\u6B65\u9AA4", hint: "\u70B9\u5DE6\u4FA7\u4EFB\u4E00\u6B65\u9AA4\u7F16\u8F91\u5176\u5C5E\u6027" }))))))));
}

// src/client/pages/search.jsx
var import_react22 = __toESM(require("react"), 1);
(window.__postapiQueue = window.__postapiQueue || []).push(["search", SearchPage]);
var MOCK_RESULT = {
  endpoints: [{ id: "ep_sample01", name: "\u67E5\u8BE2\u8BA2\u5355\u5217\u8868", method: "GET", url: "/api/v1/orders" }],
  schemas: [{ id: "sch_sample_order", name: "Order", description: "\u8BA2\u5355\u5BF9\u8C61" }],
  folders: [{ id: "fld_sample01", name: "\u8BA2\u5355\u7BA1\u7406" }],
  environments: [{ id: "env_sample_dev", name: "\u5F00\u53D1\u73AF\u5883", baseUrl: "http://127.0.0.1:8080" }]
};
var GROUPS = [
  { key: "endpoints", label: "\u63A5\u53E3", target: (id) => "#/doc/" + encodeURIComponent(id) },
  { key: "schemas", label: "\u6570\u636E\u6A21\u578B", target: (id) => "#/schema/" + encodeURIComponent(id) },
  { key: "folders", label: "\u76EE\u5F55", target: (id) => "#/doc/" + encodeURIComponent(id) },
  { key: "environments", label: "\u73AF\u5883", target: () => "#/env" }
];
function groupResults(res) {
  const data = res && res.data !== void 0 ? res.data : res;
  const out = {};
  for (const g of GROUPS) {
    const list = data && Array.isArray(data[g.key]) ? data[g.key] : [];
    out[g.key] = list.filter((item) => item && typeof item === "object").map((item) => ({
      id: item.id ? item.id : "",
      title: item.name || item.url || item.id || "(\u672A\u547D\u540D)",
      method: item.method ? item.method : "",
      url: item.url || item.baseUrl || "",
      description: item.description || ""
    }));
  }
  return out;
}
function matchEnvironments(envs, keyword) {
  const kw = String(keyword || "").trim().toLowerCase();
  if (!kw) return [];
  return (Array.isArray(envs) ? envs : []).filter((e) => e && typeof e === "object").filter((e) => String(e.name || "").toLowerCase().includes(kw) || String(e.baseUrl || "").toLowerCase().includes(kw)).map((e) => ({ id: e.id || "", name: e.name || e.id, baseUrl: e.baseUrl || "" }));
}
function hasKeyword(keyword) {
  return String(keyword || "").trim().length > 0;
}
function errText12(err) {
  return err && err.message ? err.message : String(err);
}
function markParts(text, keyword) {
  const h = highlight(text, keyword);
  if (!h.hit) return h.before;
  return [h.before, /* @__PURE__ */ (0, import_react.createElement)("mark", { key: "hit", className: "pp-search-mark" }, h.hit), h.after];
}
function highlight(text, keyword) {
  const raw = String(text || "");
  const kw = String(keyword || "").trim();
  if (!kw) return { before: raw, hit: "", after: "" };
  const at = raw.toLowerCase().indexOf(kw.toLowerCase());
  if (at < 0) return { before: raw, hit: "", after: "" };
  return {
    before: raw.slice(0, at),
    hit: raw.slice(at, at + kw.length),
    after: raw.slice(at + kw.length)
  };
}
function readQueryKeyword(query) {
  const raw = String(query || "");
  const at = raw.indexOf("q=");
  if (at < 0) return "";
  const value = raw.slice(at + 2).split("&")[0];
  try {
    return decodeURIComponent(value);
  } catch {
    return value;
  }
}
function SearchPage(props) {
  const rootRef = (0, import_react22.useRef)(null);
  const api = props && props.api || (typeof window !== "undefined" ? window.__postapiApi : void 0);
  const storage = api && api.storage;
  const route = props && props.route || {};
  const [projects, setProjects] = (0, import_react22.useState)([]);
  const [projectId, setProjectId] = (0, import_react22.useState)("");
  const [keyword, setKeyword] = (0, import_react22.useState)(() => readQueryKeyword(route.query));
  const [groups, setGroups] = (0, import_react22.useState)({ endpoints: [], schemas: [], folders: [], environments: [] });
  const [isMock, setIsMock] = (0, import_react22.useState)(true);
  const [searched, setSearched] = (0, import_react22.useState)(false);
  const [collapsed, setCollapsed] = (0, import_react22.useState)({});
  const [error, setError] = (0, import_react22.useState)("");
  const [scopes, setScopes] = (0, import_react22.useState)({ endpoints: true, folders: true, schemas: true, environments: true });
  (0, import_react22.useEffect)(() => {
    applyTheme(rootRef.current);
  }, []);
  const applyMock = () => {
    setIsMock(true);
    setProjects([{ id: "search_sample_project", name: "\u793A\u4F8B\u9879\u76EE" }]);
  };
  (0, import_react22.useEffect)(() => {
    const boot = async () => {
      if (!storage || typeof storage.listProjects !== "function") {
        applyMock();
        return;
      }
      try {
        const list = await storage.listProjects();
        if (Array.isArray(list) && list.length > 0) {
          setProjects(list);
          setProjectId(list[0].id);
          setIsMock(false);
        } else {
          setIsMock(false);
        }
      } catch (err) {
        setError("\u52A0\u8F7D\u9879\u76EE\u5217\u8868\u5931\u8D25\uFF1A" + errText12(err));
      }
    };
    boot();
  }, []);
  const runSearch = async () => {
    if (!hasKeyword(keyword)) {
      setError("\u8BF7\u8F93\u5165\u5173\u952E\u5B57");
      return;
    }
    if (!storage || typeof storage.search !== "function") {
      applyMock();
      setGroups(groupResults(MOCK_RESULT));
      setSearched(true);
      setError("\u5F53\u524D\u6865\u672A\u63D0\u4F9B api.storage.search\uFF0C\u4EE5\u4E0B\u4E3A\u6587\u4EF6\u5185 mock \u7ED3\u679C");
      return;
    }
    setError("");
    try {
      const kw2 = String(keyword).trim();
      const res = await storage.search(projectId, kw2);
      const next = groupResults(res);
      if (typeof storage.getProject === "function" && projectId) {
        const loaded = await storage.getProject(projectId);
        next.environments = groupResults({ environments: matchEnvironments(loaded && loaded.environments, kw2) }).environments;
      }
      setGroups(next);
      setSearched(true);
    } catch (err) {
      setError("\u641C\u7D22\u5931\u8D25\uFF1A" + errText12(err));
    }
  };
  const [autoQuery, setAutoQuery] = (0, import_react22.useState)("");
  (0, import_react22.useEffect)(() => {
    const q = readQueryKeyword(route.query);
    if (!hasKeyword(q)) return;
    setKeyword(q);
    if (!storage || typeof storage.search !== "function") return;
    if (isMock) return;
    if (autoQuery === route.query) return;
    setAutoQuery(route.query);
    runSearch();
  }, [route.query, projectId, storage, autoQuery, isMock]);
  const scoped = GROUPS.filter((g) => scopes[g.key] !== false);
  const total = scoped.reduce((n, g) => n + groups[g.key].length, 0);
  const visibleGroups = scoped.filter((g) => groups[g.key].length > 0);
  const toggleScope = (key) => setScopes((prev) => ({ ...prev, [key]: !prev[key] }));
  const currentProject = projects.find((p) => p && p.id === projectId);
  const sidePanel = /* @__PURE__ */ (0, import_react.createElement)("nav", { className: "pp-panel", "aria-label": "\u641C\u7D22\u8303\u56F4" }, /* @__PURE__ */ (0, import_react.createElement)("div", { className: "pp-sider-title" }, /* @__PURE__ */ (0, import_react.createElement)("span", { className: "pp-sider-title-name" }, currentProject ? currentProject.name || currentProject.id : "\u9ED8\u8BA4\u9879\u76EE"), /* @__PURE__ */ (0, import_react.createElement)("span", { className: "pp-sider-title-tag" }, total + " \u6761")), /* @__PURE__ */ (0, import_react.createElement)("div", { className: "pp-sider-tree" }, /* @__PURE__ */ (0, import_react.createElement)("div", { className: "pp-sider-head" }, /* @__PURE__ */ (0, import_react.createElement)(
    "input",
    {
      className: "pp-input pp-input-sm",
      type: "search",
      value: keyword,
      placeholder: "\u641C\u7D22\u63A5\u53E3 / URL / \u6A21\u578B",
      "aria-label": "\u641C\u7D22\u5173\u952E\u5B57",
      onChange: (e) => setKeyword(e.target.value),
      onKeyDown: (e) => {
        if (e.key === "Enter") runSearch();
      }
    }
  ), /* @__PURE__ */ (0, import_react.createElement)("button", { className: "pp-btn pp-btn-sm pp-btn-primary", onClick: runSearch }, "\u641C\u7D22")), /* @__PURE__ */ (0, import_react.createElement)("div", { className: "pp-tree-group", "data-depth": "1" }, "\u641C\u7D22\u8303\u56F4"), GROUPS.map((g) => /* @__PURE__ */ (0, import_react.createElement)(
    "label",
    {
      key: g.key,
      className: "pp-tree-node",
      "data-active": scopes[g.key] ? "true" : "false"
    },
    /* @__PURE__ */ (0, import_react.createElement)(
      "input",
      {
        type: "checkbox",
        checked: scopes[g.key] !== false,
        onChange: () => toggleScope(g.key)
      }
    ),
    /* @__PURE__ */ (0, import_react.createElement)("span", { className: "pp-ellipsis" }, g.label),
    /* @__PURE__ */ (0, import_react.createElement)("span", { className: "pp-meta" }, groups[g.key].length)
  ))));
  const kw = String(keyword || "").trim();
  return /* @__PURE__ */ (0, import_react.createElement)("div", { className: "pp-scope pp-page-flush", "data-page": "search", ref: rootRef }, /* @__PURE__ */ (0, import_react.createElement)("div", { className: "pp-split" }, sidePanel, /* @__PURE__ */ (0, import_react.createElement)("div", { className: "pp-pane", style: { padding: 0, minHeight: 0, overflow: "auto" } }, /* @__PURE__ */ (0, import_react.createElement)("div", { className: "pp-overview-head" }, /* @__PURE__ */ (0, import_react.createElement)("span", { className: "pp-overview-title" }, "\u5168\u5C40\u641C\u7D22"), /* @__PURE__ */ (0, import_react.createElement)("div", { className: "pp-overview-actions" }, /* @__PURE__ */ (0, import_react.createElement)("span", { className: "pp-meta pp-search-summary" }, searched ? "\u547D\u4E2D " + total + " \u6761 \xB7 " + visibleGroups.length + " \u4E2A\u5206\u7EC4" : "\u5C1A\u672A\u641C\u7D22"))), /* @__PURE__ */ (0, import_react.createElement)("div", { className: "pp-overview-content", style: { padding: "var(--sp-4) var(--sp-5)" } }, /* @__PURE__ */ (0, import_react.createElement)("div", { className: "pp-search-bar" }, /* @__PURE__ */ (0, import_react.createElement)(
    "input",
    {
      className: "pp-input pp-search-input",
      placeholder: "\u641C\u7D22\u63A5\u53E3\u540D\u79F0 / URL / \u63CF\u8FF0 / \u6A21\u578B / \u76EE\u5F55 / \u73AF\u5883\uFF0C\u56DE\u8F66\u5373\u641C",
      value: keyword,
      onChange: (e) => setKeyword(e.target.value),
      onKeyDown: (e) => {
        if (e.key === "Enter") runSearch();
      }
    }
  ), /* @__PURE__ */ (0, import_react.createElement)("button", { className: "pp-btn pp-btn-primary pp-search-btn", onClick: runSearch }, "\u641C\u7D22")), /* @__PURE__ */ (0, import_react.createElement)("div", { className: "pp-meta pp-search-source" }, isMock ? "\u793A\u4F8B\u6570\u636E \u2014 api.storage.search \u4E0D\u53EF\u7528\uFF0C\u4EE5\u4E0B\u4E3A\u6587\u4EF6\u5185 mock" : "\u6570\u636E\u6765\u6E90\uFF1Aapi.storage.search\uFF08\u540D\u79F0 / url / \u63CF\u8FF0\uFF0C\u5927\u5C0F\u5199\u4E0D\u654F\u611F\uFF09+ getProject.environments\uFF08\u73AF\u5883\u7EC4\u672C\u5730\u8FC7\u6EE4\uFF09"), error ? /* @__PURE__ */ (0, import_react.createElement)("div", { className: "pp-note pp-note-bad" }, error) : null, !searched ? /* @__PURE__ */ (0, import_react.createElement)("div", { className: "pp-search-hint" }, /* @__PURE__ */ (0, import_react.createElement)(EmptyState, { text: "\u8F93\u5165\u5173\u952E\u5B57\u5F00\u59CB\u641C\u7D22", hint: "\u53EF\u641C\u63A5\u53E3\u540D\u79F0\u3001URL\u3001\u63CF\u8FF0\uFF0C\u4E5F\u53EF\u641C\u6570\u636E\u6A21\u578B\u3001\u76EE\u5F55\u4E0E\u73AF\u5883", icon: "search" })) : total === 0 ? /* @__PURE__ */ (0, import_react.createElement)("div", { className: "pp-search-hint" }, /* @__PURE__ */ (0, import_react.createElement)(EmptyState, { text: "\u6CA1\u6709\u5339\u914D\u300C" + kw + "\u300D\u7684\u7ED3\u679C", hint: "\u6362\u4E2A\u5173\u952E\u5B57\uFF0C\u6216\u68C0\u67E5\u662F\u5426\u9009\u9519\u4E86\u9879\u76EE", icon: "search" })) : /* @__PURE__ */ (0, import_react.createElement)("div", { className: "pp-search-results" }, visibleGroups.map((g) => /* @__PURE__ */ (0, import_react.createElement)("section", { key: g.key, className: "pp-search-group" }, /* @__PURE__ */ (0, import_react.createElement)(
    "button",
    {
      className: "pp-search-group-head",
      "data-collapsed": collapsed[g.key] ? "true" : "false",
      "aria-expanded": collapsed[g.key] ? "false" : "true",
      onClick: () => setCollapsed({ ...collapsed, [g.key]: !collapsed[g.key] })
    },
    /* @__PURE__ */ (0, import_react.createElement)("span", { className: "pp-search-caret" }, collapsed[g.key] ? "\u25B8" : "\u25BE"),
    /* @__PURE__ */ (0, import_react.createElement)("span", { className: "pp-tree-group" }, g.label),
    /* @__PURE__ */ (0, import_react.createElement)("span", { className: "pp-search-count" }, groups[g.key].length),
    /* @__PURE__ */ (0, import_react.createElement)("span", { className: "pp-toolbar-spacer" }),
    /* @__PURE__ */ (0, import_react.createElement)("span", { className: "pp-meta" }, "\u547D\u4E2D ", groups[g.key].length, " \u6761")
  ), collapsed[g.key] ? null : /* @__PURE__ */ (0, import_react.createElement)("div", { className: "pp-list pp-search-list" }, groups[g.key].map((item) => /* @__PURE__ */ (0, import_react.createElement)(
    "a",
    {
      key: g.key + "-" + item.id,
      className: "pp-list-row pp-search-row",
      href: g.target(item.id)
    },
    item.method ? /* @__PURE__ */ (0, import_react.createElement)("span", { className: "pp-method", "data-method": item.method }, item.method) : /* @__PURE__ */ (0, import_react.createElement)("span", { className: "pp-search-dot" }),
    g.key === "endpoints" && /* @__PURE__ */ (0, import_react.createElement)(
      "span",
      {
        className: "pp-ep-at",
        title: "\u5F15\u7528\u5230\u4F1A\u8BDD\u8F93\u5165\u6846",
        role: "button",
        "aria-label": "\u5F15\u7528\u63A5\u53E3 " + (item.title || item.id) + " \u5230\u4F1A\u8BDD\u8F93\u5165\u6846",
        onClick: endpointAtClickHandler({ projectId, id: item.id, name: item.title, method: item.method, url: item.url })
      },
      "@"
    ),
    /* @__PURE__ */ (0, import_react.createElement)("span", { className: "pp-ellipsis pp-search-name" }, markParts(item.title, kw)),
    /* @__PURE__ */ (0, import_react.createElement)("span", { className: "pp-meta pp-ellipsis pp-search-sub" }, item.url || item.description || "")
  ))))))))));
}

// src/client/pages/settings.jsx
var import_react23 = __toESM(require("react"), 1);
(window.__postapiQueue = window.__postapiQueue || []).push(["settings", SettingsPage]);
var DEFAULT_STORE_ROOT = "E:/User/\u6587\u6863/api";
var DEFAULT_SETTINGS = { mockPort: 4010, proxyUrl: "", requestTimeoutMs: 3e4, historyLimit: 200 };
var GROUPS2 = [
  { id: "all", label: "\u5168\u90E8\u8BBE\u7F6E" },
  { id: "basic", label: "\u57FA\u7840\u4FE1\u606F" },
  { id: "request", label: "\u8BF7\u6C42\u8BBE\u7F6E" },
  { id: "mock", label: "Mock \u8BBE\u7F6E" },
  { id: "data", label: "\u6570\u636E\u76EE\u5F55" },
  { id: "collab", label: "\u534F\u4F5C\uFF08\u89C4\u5212\u4E2D\uFF09" }
];
function normalizeSettings(raw) {
  const src = raw && typeof raw === "object" ? raw : {};
  const num = (v, fallback) => {
    const n = Number(v);
    return Number.isFinite(n) && n >= 0 ? n : fallback;
  };
  return {
    mockPort: Math.min(65535, Math.max(1, Math.round(num(src.mockPort, DEFAULT_SETTINGS.mockPort)))),
    proxyUrl: String(src.proxyUrl || ""),
    requestTimeoutMs: Math.max(1e3, Math.round(num(src.requestTimeoutMs, DEFAULT_SETTINGS.requestTimeoutMs))),
    historyLimit: Math.max(1, Math.round(num(src.historyLimit, DEFAULT_SETTINGS.historyLimit)))
  };
}
function storeRootOf(injected) {
  if (typeof injected === "string" && injected.trim()) return injected;
  try {
    const draft = typeof localStorage !== "undefined" ? localStorage.getItem("postapi.settings.storeRoot") : null;
    return draft || DEFAULT_STORE_ROOT;
  } catch {
    return DEFAULT_STORE_ROOT;
  }
}
function errText13(err) {
  return err && err.message ? err.message : String(err);
}
function SettingsPage(props) {
  const rootRef = (0, import_react23.useRef)(null);
  const api = props && props.api || (typeof window !== "undefined" ? window.__postapiApi : void 0);
  const storage = api && api.storage;
  const [projects, setProjects] = (0, import_react23.useState)([]);
  const [projectId, setProjectId] = (0, import_react23.useState)("");
  const [storeRoot] = (0, import_react23.useState)(() => storeRootOf(props && props.storeRoot || api && api.storeRoot));
  const [theme, setTheme] = (0, import_react23.useState)(readTheme);
  const [locale, setLocale] = (0, import_react23.useState)(readLocale);
  const [settings, setSettings] = (0, import_react23.useState)(DEFAULT_SETTINGS);
  const [savedSnapshot, setSavedSnapshot] = (0, import_react23.useState)(() => JSON.stringify(normalizeSettings(DEFAULT_SETTINGS)));
  const settingsKey = JSON.stringify(normalizeSettings(settings));
  const dirty = settingsKey !== savedSnapshot;
  const [isMock, setIsMock] = (0, import_react23.useState)(true);
  const [error, setError] = (0, import_react23.useState)("");
  const [notice, setNotice] = (0, import_react23.useState)("");
  const [group, setGroup] = (0, import_react23.useState)("all");
  const [menuFilter, setMenuFilter] = (0, import_react23.useState)("");
  (0, import_react23.useEffect)(() => {
    applyTheme(rootRef.current);
  }, []);
  (0, import_react23.useEffect)(() => {
    if (api && typeof api.storeRoot === "string" && api.storeRoot.trim()) return void 0;
    if (typeof setInterval !== "function") return void 0;
    let tries = 0;
    const id = setInterval(() => {
      tries += 1;
      const value = api && api.storeRoot;
      if (typeof value === "string" && value.trim()) {
        setStoreRoot(value);
        clearInterval(id);
        return;
      }
      if (tries > 20) clearInterval(id);
    }, 200);
    return () => clearInterval(id);
  }, []);
  (0, import_react23.useEffect)(() => {
    const boot = async () => {
      if (!storage || typeof storage.listProjects !== "function") return;
      try {
        const list = await storage.listProjects();
        if (Array.isArray(list) && list.length > 0) {
          setProjects(list);
          setProjectId(list[0].id);
          setIsMock(false);
          if (typeof storage.getProject === "function") {
            const loaded = await storage.getProject(list[0].id);
            if (loaded && loaded.settings) {
              const payload = normalizeSettings(loaded.settings);
              setSettings(payload);
              setSavedSnapshot(JSON.stringify(payload));
            }
          }
        } else {
          setIsMock(false);
        }
      } catch (err) {
        setError("\u52A0\u8F7D\u8BBE\u7F6E\u5931\u8D25\uFF1A" + errText13(err));
      }
    };
    boot();
  }, []);
  const patch = (p) => {
    setSettings({ ...settings, ...p });
    setNotice("");
  };
  const applyThemeChoice = (value) => {
    setTheme(value);
    saveTheme(value);
    if (rootRef.current) rootRef.current.setAttribute("data-theme", value);
    setNotice("\u4E3B\u9898\u5DF2\u5207\u6362\uFF1A" + (value === "dark" ? "\u6DF1\u8272" : "\u6D45\u8272"));
  };
  const applyLocaleChoice = (value) => {
    setLocale(value);
    saveLocale(value);
    setNotice("\u8BED\u8A00\u5DF2\u5207\u6362\uFF1A" + (value === "zh-CN" ? "\u7B80\u4F53\u4E2D\u6587" : "English"));
  };
  const persist = async () => {
    if (!storage || typeof storage.saveProjectSettings !== "function") {
      setError("\u5F53\u524D\u6865\u672A\u63D0\u4F9B api.storage.saveProjectSettings\uFF0C\u8BBE\u7F6E\u4EC5\u4FDD\u5B58\u5728\u9875\u9762\u5185");
      return;
    }
    setError("");
    setNotice("");
    try {
      const payload = normalizeSettings(settings);
      await storage.saveProjectSettings(projectId, payload);
      setSettings(payload);
      setSavedSnapshot(JSON.stringify(payload));
      setNotice("\u5DF2\u4FDD\u5B58\u9879\u76EE\u8BBE\u7F6E");
    } catch (err) {
      setError("\u4FDD\u5B58\u8BBE\u7F6E\u5931\u8D25\uFF1A" + errText13(err));
    }
  };
  const reloadProject = async (id) => {
    if (!storage || typeof storage.getProject !== "function") {
      setError("\u5F53\u524D\u6865\u672A\u63D0\u4F9B api.storage.getProject");
      return;
    }
    setError("");
    setNotice("");
    try {
      const loaded = await storage.getProject(id);
      if (loaded) setSettings(normalizeSettings(loaded.settings));
      setNotice("\u5DF2\u8F7D\u5165\u9879\u76EE\u8BBE\u7F6E");
    } catch (err) {
      setError("\u8F7D\u5165\u8BBE\u7F6E\u5931\u8D25\uFF1A" + errText13(err));
    }
  };
  const kw = menuFilter.trim();
  const visibleGroups = GROUPS2.filter((g) => !kw || g.label.includes(kw));
  const projectName = (projects.find((p) => p.id === projectId) || {}).name || "\u9ED8\u8BA4\u9879\u76EE";
  return /* @__PURE__ */ (0, import_react.createElement)("div", { className: "pp-scope pp-page-flush", "data-page": "settings", ref: rootRef }, /* @__PURE__ */ (0, import_react.createElement)("div", { className: "pp-split" }, /* @__PURE__ */ (0, import_react.createElement)("nav", { className: "pp-panel", "aria-label": "\u8BBE\u7F6E\u5206\u7EC4" }, /* @__PURE__ */ (0, import_react.createElement)("div", { className: "pp-sider-title" }, /* @__PURE__ */ (0, import_react.createElement)("span", { className: "pp-sider-title-name" }, projectName), /* @__PURE__ */ (0, import_react.createElement)("span", { className: "pp-sider-title-tag" }, GROUPS2.length, " \u4E2A\u5206\u7EC4")), /* @__PURE__ */ (0, import_react.createElement)("div", { className: "pp-sider-tree" }, /* @__PURE__ */ (0, import_react.createElement)("div", { className: "pp-sider-head" }, /* @__PURE__ */ (0, import_react.createElement)(
    "input",
    {
      className: "pp-input pp-input-sm",
      type: "search",
      placeholder: "\u641C\u7D22\u5206\u7EC4",
      value: menuFilter,
      "aria-label": "\u641C\u7D22\u5206\u7EC4",
      onChange: (e) => setMenuFilter(e.target.value)
    }
  )), visibleGroups.map((g) => /* @__PURE__ */ (0, import_react.createElement)(
    "div",
    {
      key: g.id,
      className: "pp-settings-menu-item",
      "data-active": group === g.id ? "true" : "false",
      onClick: () => {
        setGroup(g.id);
        setNotice("");
      }
    },
    g.label
  )), visibleGroups.length === 0 ? /* @__PURE__ */ (0, import_react.createElement)("div", { className: "pp-meta" }, "\u6CA1\u6709\u5339\u914D\u7684\u5206\u7EC4") : null)), /* @__PURE__ */ (0, import_react.createElement)("div", { className: "pp-pane", style: { padding: 0, minHeight: 0, overflow: "auto" } }, /* @__PURE__ */ (0, import_react.createElement)("div", { className: "pp-overview-head" }, /* @__PURE__ */ (0, import_react.createElement)("span", { className: "pp-overview-title" }, "\u8BBE\u7F6E"), /* @__PURE__ */ (0, import_react.createElement)("div", { className: "pp-overview-actions" }, /* @__PURE__ */ (0, import_react.createElement)("label", { className: "pp-meta" }, "\u9879\u76EE"), /* @__PURE__ */ (0, import_react.createElement)(
    "select",
    {
      className: "pp-select",
      value: projectId,
      onChange: (e) => {
        const v = e.target.value;
        setProjectId(v);
        reloadProject(v);
      }
    },
    /* @__PURE__ */ (0, import_react.createElement)("option", { value: "" }, projects.length ? "\u8BF7\u9009\u62E9\u9879\u76EE" : "\u6682\u65E0\u9879\u76EE"),
    projects.map((p) => /* @__PURE__ */ (0, import_react.createElement)("option", { key: p.id, value: p.id }, p.name || p.id))
  ), dirty ? /* @__PURE__ */ (0, import_react.createElement)("span", { className: "pp-pill pp-pill-warn" }, "\u672A\u4FDD\u5B58") : null, /* @__PURE__ */ (0, import_react.createElement)("button", { className: "pp-btn pp-btn-primary", onClick: persist, disabled: !dirty }, "\u4FDD\u5B58\u9879\u76EE\u8BBE\u7F6E"))), /* @__PURE__ */ (0, import_react.createElement)("div", { className: "pp-overview-content" }, /* @__PURE__ */ (0, import_react.createElement)("div", { className: "pp-toolbar" }, /* @__PURE__ */ (0, import_react.createElement)("span", { className: "pp-meta" }, isMock ? "\u793A\u4F8B\u6570\u636E \u2014 api.storage \u4E0D\u53EF\u7528\uFF0C\u9879\u76EE\u8BBE\u7F6E\u9879\u4E3A\u6587\u4EF6\u5185\u9ED8\u8BA4\u503C" : "\u6570\u636E\u6765\u6E90\uFF1Aapi.storage\uFF08getProject / saveProjectSettings\uFF09"), /* @__PURE__ */ (0, import_react.createElement)("span", { className: "pp-toolbar-spacer" }), /* @__PURE__ */ (0, import_react.createElement)("span", { className: "pp-meta" }, projectId ? "\u5F53\u524D\u9879\u76EE\uFF1A" + projectId : "\u672A\u9009\u62E9\u9879\u76EE")), error ? /* @__PURE__ */ (0, import_react.createElement)("div", { className: "pp-note pp-note-bad" }, error) : null, notice ? /* @__PURE__ */ (0, import_react.createElement)("div", { className: "pp-note pp-note-ok" }, notice) : null, /* @__PURE__ */ (0, import_react.createElement)("div", null, group === "all" || group === "basic" ? /* @__PURE__ */ (0, import_react.createElement)("div", { className: "pp-settings-group" }, /* @__PURE__ */ (0, import_react.createElement)("div", { className: "pp-settings-group-title" }, "\u57FA\u7840\u4FE1\u606F"), /* @__PURE__ */ (0, import_react.createElement)("p", { className: "pp-settings-group-desc" }, "\u5916\u89C2\u4E0E\u8BED\u8A00\u5B58\u5728\u672C\u673A\u8349\u7A3F\uFF08localStorage\uFF09\uFF0C\u4E0D\u968F\u9879\u76EE\u6587\u4EF6\u540C\u6B65"), /* @__PURE__ */ (0, import_react.createElement)("div", { className: "pp-form-row" }, /* @__PURE__ */ (0, import_react.createElement)("label", { className: "pp-form-label" }, "\u4E3B\u9898"), /* @__PURE__ */ (0, import_react.createElement)("select", { className: "pp-select", value: theme, onChange: (e) => applyThemeChoice(e.target.value) }, /* @__PURE__ */ (0, import_react.createElement)("option", { value: "light" }, "\u6D45\u8272"), /* @__PURE__ */ (0, import_react.createElement)("option", { value: "dark" }, "\u6DF1\u8272"))), /* @__PURE__ */ (0, import_react.createElement)("div", { className: "pp-form-row" }, /* @__PURE__ */ (0, import_react.createElement)("label", { className: "pp-form-label" }, "\u8BED\u8A00"), /* @__PURE__ */ (0, import_react.createElement)("select", { className: "pp-select", value: locale, onChange: (e) => applyLocaleChoice(e.target.value) }, /* @__PURE__ */ (0, import_react.createElement)("option", { value: "zh-CN" }, "\u7B80\u4F53\u4E2D\u6587"), /* @__PURE__ */ (0, import_react.createElement)("option", { value: "en" }, "English"))), /* @__PURE__ */ (0, import_react.createElement)("div", { className: "pp-form-row" }, /* @__PURE__ */ (0, import_react.createElement)("label", { className: "pp-form-label" }, "\u9879\u76EE"), /* @__PURE__ */ (0, import_react.createElement)("span", { className: "pp-meta" }, projectId || "\uFF08\u672A\u9009\u62E9\u9879\u76EE\uFF09"))) : null, group === "all" || group === "request" ? /* @__PURE__ */ (0, import_react.createElement)("div", { className: "pp-settings-group" }, /* @__PURE__ */ (0, import_react.createElement)("div", { className: "pp-settings-group-title" }, "\u8BF7\u6C42\u8BBE\u7F6E"), /* @__PURE__ */ (0, import_react.createElement)("p", { className: "pp-settings-group-desc" }, "\u53D1\u9001\u8BF7\u6C42\u65F6\u7684\u8D85\u65F6\u3001\u4EE3\u7406\u4E0E\u5386\u53F2\u4FDD\u7559\u6761\u6570"), /* @__PURE__ */ (0, import_react.createElement)("div", { className: "pp-form-row" }, /* @__PURE__ */ (0, import_react.createElement)("label", { className: "pp-form-label" }, "\u8D85\u65F6 (ms)"), /* @__PURE__ */ (0, import_react.createElement)(
    "input",
    {
      className: "pp-input pp-input-mono",
      inputMode: "numeric",
      value: settings.requestTimeoutMs,
      onBlur: () => patch(normalizeSettings(settings)),
      onChange: (e) => patch({ requestTimeoutMs: e.target.value })
    }
  )), /* @__PURE__ */ (0, import_react.createElement)("div", { className: "pp-form-row" }, /* @__PURE__ */ (0, import_react.createElement)("label", { className: "pp-form-label" }, "\u4EE3\u7406"), /* @__PURE__ */ (0, import_react.createElement)(
    "input",
    {
      className: "pp-input pp-input-mono",
      placeholder: "http://127.0.0.1:7890\uFF08\u7559\u7A7A\u4E3A\u76F4\u8FDE\uFF09",
      value: settings.proxyUrl,
      onChange: (e) => patch({ proxyUrl: e.target.value })
    }
  )), /* @__PURE__ */ (0, import_react.createElement)("div", { className: "pp-form-row" }, /* @__PURE__ */ (0, import_react.createElement)("label", { className: "pp-form-label" }, "\u5386\u53F2\u6761\u6570"), /* @__PURE__ */ (0, import_react.createElement)(
    "input",
    {
      className: "pp-input pp-input-mono",
      inputMode: "numeric",
      value: settings.historyLimit,
      onBlur: () => patch(normalizeSettings(settings)),
      onChange: (e) => patch({ historyLimit: e.target.value })
    }
  ))) : null, group === "all" || group === "mock" ? /* @__PURE__ */ (0, import_react.createElement)("div", { className: "pp-settings-group" }, /* @__PURE__ */ (0, import_react.createElement)("div", { className: "pp-settings-group-title" }, "Mock \u8BBE\u7F6E"), /* @__PURE__ */ (0, import_react.createElement)("p", { className: "pp-settings-group-desc" }, "\u672C\u5730 Mock \u670D\u52A1\u76D1\u542C\u7AEF\u53E3\uFF081~65535\uFF09\uFF0C\u4FDD\u5B58\u540E\u4E0B\u6B21\u542F\u52A8\u751F\u6548"), /* @__PURE__ */ (0, import_react.createElement)("div", { className: "pp-form-row" }, /* @__PURE__ */ (0, import_react.createElement)("label", { className: "pp-form-label" }, "Mock \u7AEF\u53E3"), /* @__PURE__ */ (0, import_react.createElement)(
    "input",
    {
      className: "pp-input pp-input-mono",
      inputMode: "numeric",
      value: settings.mockPort,
      onBlur: () => patch(normalizeSettings(settings)),
      onChange: (e) => patch({ mockPort: e.target.value })
    }
  )), /* @__PURE__ */ (0, import_react.createElement)("div", { className: "pp-form-row" }, /* @__PURE__ */ (0, import_react.createElement)("label", { className: "pp-form-label" }, "Mock \u5730\u5740"), /* @__PURE__ */ (0, import_react.createElement)("span", { className: "pp-mono pp-ellipsis" }, "http://127.0.0.1:" + normalizeSettings(settings).mockPort + "/mock/" + (projectId || "<projectId>")))) : null, group === "all" || group === "data" ? /* @__PURE__ */ (0, import_react.createElement)("div", { className: "pp-settings-group" }, /* @__PURE__ */ (0, import_react.createElement)("div", { className: "pp-settings-group-title" }, "\u6570\u636E\u76EE\u5F55"), /* @__PURE__ */ (0, import_react.createElement)("p", { className: "pp-settings-group-desc" }, "\u5B58\u50A8\u6839\u76EE\u5F55\u7531 host \u6784\u9020\u53C2\u6570\u6CE8\u5165\uFF08createStorageService(basePath)\uFF09\uFF0C\u9875\u9762\u53EA\u8BFB\u5C55\u793A"), /* @__PURE__ */ (0, import_react.createElement)("div", { className: "pp-form-row" }, /* @__PURE__ */ (0, import_react.createElement)("label", { className: "pp-form-label" }, "\u5B58\u50A8\u8DEF\u5F84"), /* @__PURE__ */ (0, import_react.createElement)("input", { className: "pp-input pp-input-mono", readOnly: true, value: storeRoot })), /* @__PURE__ */ (0, import_react.createElement)("div", { className: "pp-form-row" }, /* @__PURE__ */ (0, import_react.createElement)("label", { className: "pp-form-label" }, "\u9879\u76EE\u6587\u4EF6"), /* @__PURE__ */ (0, import_react.createElement)("span", { className: "pp-mono pp-ellipsis" }, storeRoot + "/" + (projectId || "<projectId>") + "/project.json"))) : null, group === "all" || group === "collab" ? /* @__PURE__ */ (0, import_react.createElement)("div", { className: "pp-settings-group" }, /* @__PURE__ */ (0, import_react.createElement)("div", { className: "pp-settings-group-title" }, "\u534F\u4F5C\uFF08\u89C4\u5212\u4E2D\uFF09"), /* @__PURE__ */ (0, import_react.createElement)("p", { className: "pp-muted" }, "\u6210\u5458\u7BA1\u7406\u3001\u53D8\u66F4\u5386\u53F2\u4E0E\u5BA1\u8BA1\u65E5\u5FD7\u4E3A P2 \u5360\u4F4D\uFF1A\u672C\u63D2\u4EF6\u65E0\u670D\u52A1\u7AEF\uFF0C\u4E0D\u505A\u4E91\u7AEF\u8D26\u53F7 / \u56E2\u961F\u540C\u6B65 / \u5BA1\u8BA1\u65E5\u5FD7\u3002")) : null)))));
}

// src/client/pages-entry.js
ensureGlobals();

// src/client/index.js
function installStyles() {
  if (typeof document === "undefined") return () => {
  };
  const existing = document.querySelector('style[data-plugin="dsh-postapi"]');
  if (existing) return () => {
    existing.remove();
  };
  const el = document.createElement("style");
  el.setAttribute("data-plugin", "dsh-postapi");
  el.setAttribute("data-plugin-css", "design-tokens");
  el.textContent = design_tokens_default;
  document.head.append(el);
  return () => {
    el.remove();
  };
}
var inject = ["slots", "locale", "sidebarRightTabs"];
function safeEffect(ctx, label, body) {
  ctx.effect(() => {
    const result = body();
    if (result === void 0 || result === null) return void 0;
    if (typeof result === "function") return result;
    if (typeof result.then === "function" || typeof result[Symbol.iterator] === "function" || typeof result[Symbol.asyncIterator] === "function") return result;
    console.warn("[dsh-postapi] " + label + " \u8FD4\u56DE\u4E86\u975E disposer \u503C\uFF08\u5DF2\u5FFD\u7565\uFF09\uFF1A", typeof result);
    return void 0;
  }, label);
}
function apply(ctx) {
  console.info("[dsh-postapi] client apply \u5DF2\u6267\u884C", { hasTabs: !!ctx.sidebarRightTabs, hasSlots: !!ctx.slots, hasLocale: !!ctx.locale });
  ensureGlobals();
  if (!ctx.sidebarRightTabs || !ctx.slots) {
    console.warn("[dsh-postapi] \u5BBF\u4E3B\u672A\u63D0\u4F9B sidebarRightTabs / slots \u670D\u52A1\uFF0C\u53F3\u4FA7\u680F\u9875\u7B7E\u4E0D\u4F1A\u6302\u8F7D");
    return;
  }
  const t = ctx.locale ? ctx.locale.bind(POSTAPI_NS) : (key) => zh[key] ?? key;
  safeEffect(ctx, "dsh-postapi: design tokens", () => installStyles());
  safeEffect(ctx, "dsh-postapi: postapi tab type", () => ctx.sidebarRightTabs.register(postapiDefinition(t)));
  if (ctx.locale) {
    safeEffect(ctx, "dsh-postapi: dictionaries", () => ctx.locale.register(POSTAPI_NS, { zh, en }));
  }
  safeEffect(ctx, "dsh-postapi: tab body", () => ctx.slots.inject("sidebar.right.pane.tab", () => ctx.slots.register(
    { name: "sidebar.right.pane.tab", key: POSTAPI_ID, locale: POSTAPI_NS },
    PostApiBody
  )));
  safeEffect(ctx, "dsh-postapi: tab title", () => ctx.slots.inject("sidebar.right.pane.tab.title", () => ctx.slots.register(
    { name: "sidebar.right.pane.tab.title", key: POSTAPI_ID },
    ApiTitle
  )));
  try {
    safeEffect(ctx, "dsh-postapi: composer badge", () => ctx.slots.inject("conversation.composer.dock", () => ctx.slots.register(
      { name: "conversation.composer.dock", id: "dsh-postapi", order: 5, inject: (sessionId) => ({ sessionId }) },
      ComposerBadge
    )));
  } catch (err) {
    console.warn("[dsh-postapi] composer \u5FBD\u7AE0\u672A\u6CE8\u518C\uFF08slot \u63D0\u4F9B\u65B9\u7F3A\u5931\uFF09\uFF1A", err && err.message);
  }
  safeEffect(ctx, "dsh-postapi: bridge api install", () => {
    installApi();
    return () => {
      if (typeof window !== "undefined" && window.__postapiApi) delete window.__postapiApi;
    };
  });
  if (typeof ctx.inject === "function") {
    try {
      ctx.inject(["inputTriggers", "uiConversation", "sidebarRight", "sessions"], (scope) => {
        safeEffect(scope, "dsh-postapi: endpoint references", () => installEndpointReferences(scope));
      });
    } catch (err) {
      console.warn("[dsh-postapi] \u63A5\u53E3\u5F15\u7528\u6CE8\u518C\u5931\u8D25\uFF08\u529F\u80FD\u7F3A\u5E2D\uFF0C\u4E0D\u5F71\u54CD\u9875\u7B7E\uFF09\uFF1A", err && err.message);
    }
  }
}

    Object.assign(exports, module.exports);
    return module.exports;
  },
});

