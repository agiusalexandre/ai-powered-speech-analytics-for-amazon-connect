/******/ (function(modules) { // webpackBootstrap
/******/ 	// The module cache
/******/ 	var installedModules = {};
/******/
/******/ 	// The require function
/******/ 	function __webpack_require__(moduleId) {
/******/
/******/ 		// Check if module is in cache
/******/ 		if(installedModules[moduleId]) {
/******/ 			return installedModules[moduleId].exports;
/******/ 		}
/******/ 		// Create a new module (and put it into the cache)
/******/ 		var module = installedModules[moduleId] = {
/******/ 			i: moduleId,
/******/ 			l: false,
/******/ 			exports: {}
/******/ 		};
/******/
/******/ 		// Execute the module function
/******/ 		modules[moduleId].call(module.exports, module, module.exports, __webpack_require__);
/******/
/******/ 		// Flag the module as loaded
/******/ 		module.l = true;
/******/
/******/ 		// Return the exports of the module
/******/ 		return module.exports;
/******/ 	}
/******/
/******/
/******/ 	// expose the modules object (__webpack_modules__)
/******/ 	__webpack_require__.m = modules;
/******/
/******/ 	// expose the module cache
/******/ 	__webpack_require__.c = installedModules;
/******/
/******/ 	// define getter function for harmony exports
/******/ 	__webpack_require__.d = function(exports, name, getter) {
/******/ 		if(!__webpack_require__.o(exports, name)) {
/******/ 			Object.defineProperty(exports, name, { enumerable: true, get: getter });
/******/ 		}
/******/ 	};
/******/
/******/ 	// define __esModule on exports
/******/ 	__webpack_require__.r = function(exports) {
/******/ 		if(typeof Symbol !== 'undefined' && Symbol.toStringTag) {
/******/ 			Object.defineProperty(exports, Symbol.toStringTag, { value: 'Module' });
/******/ 		}
/******/ 		Object.defineProperty(exports, '__esModule', { value: true });
/******/ 	};
/******/
/******/ 	// create a fake namespace object
/******/ 	// mode & 1: value is a module id, require it
/******/ 	// mode & 2: merge all properties of value into the ns
/******/ 	// mode & 4: return value when already ns object
/******/ 	// mode & 8|1: behave like require
/******/ 	__webpack_require__.t = function(value, mode) {
/******/ 		if(mode & 1) value = __webpack_require__(value);
/******/ 		if(mode & 8) return value;
/******/ 		if((mode & 4) && typeof value === 'object' && value && value.__esModule) return value;
/******/ 		var ns = Object.create(null);
/******/ 		__webpack_require__.r(ns);
/******/ 		Object.defineProperty(ns, 'default', { enumerable: true, value: value });
/******/ 		if(mode & 2 && typeof value != 'string') for(var key in value) __webpack_require__.d(ns, key, function(key) { return value[key]; }.bind(null, key));
/******/ 		return ns;
/******/ 	};
/******/
/******/ 	// getDefaultExport function for compatibility with non-harmony modules
/******/ 	__webpack_require__.n = function(module) {
/******/ 		var getter = module && module.__esModule ?
/******/ 			function getDefault() { return module['default']; } :
/******/ 			function getModuleExports() { return module; };
/******/ 		__webpack_require__.d(getter, 'a', getter);
/******/ 		return getter;
/******/ 	};
/******/
/******/ 	// Object.prototype.hasOwnProperty.call
/******/ 	__webpack_require__.o = function(object, property) { return Object.prototype.hasOwnProperty.call(object, property); };
/******/
/******/ 	// __webpack_public_path__
/******/ 	__webpack_require__.p = "";
/******/
/******/
/******/ 	// Load entry module and return exports
/******/ 	return __webpack_require__(__webpack_require__.s = "./src/index.js");
/******/ })
/************************************************************************/
/******/ ({

/***/ "./node_modules/webpack/buildin/global.js":
/*!***********************************!*\
  !*** (webpack)/buildin/global.js ***!
  \***********************************/
/*! no static exports found */
/***/ (function(module, exports) {

eval("var g;\n\n// This works in non-strict mode\ng = (function() {\n\treturn this;\n})();\n\ntry {\n\t// This works if eval is allowed (see CSP)\n\tg = g || new Function(\"return this\")();\n} catch (e) {\n\t// This works if the window reference is available\n\tif (typeof window === \"object\") g = window;\n}\n\n// g can still be undefined, but nothing to do about it...\n// We return undefined, instead of nothing here, so it's\n// easier to handle this case. if(!global) { ...}\n\nmodule.exports = g;\n\n\n//# sourceURL=webpack:///(webpack)/buildin/global.js?");

/***/ }),

/***/ "./src/constants.js":
/*!**************************!*\
  !*** ./src/constants.js ***!
  \**************************/
/*! exports provided: TASK_EVENTS, CONTENT_TYPE, CONTENT_TYPE_TO_EVENT_MAP, EVENT, MESSAGE */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
eval("__webpack_require__.r(__webpack_exports__);\n/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, \"TASK_EVENTS\", function() { return TASK_EVENTS; });\n/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, \"CONTENT_TYPE\", function() { return CONTENT_TYPE; });\n/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, \"CONTENT_TYPE_TO_EVENT_MAP\", function() { return CONTENT_TYPE_TO_EVENT_MAP; });\n/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, \"EVENT\", function() { return EVENT; });\n/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, \"MESSAGE\", function() { return MESSAGE; });\nconst TASK_EVENTS = {\n  INCOMING_MESSAGE: 'INCOMING_MESSAGE',\n  TRANSFER_FAILED: 'TRANSFER_FAILED',\n  TRANSFER_SUCCEEDED: 'TRANSFER_SUCCEEDED',\n  TRANSFER_INITIATED: 'TRANSFER_INITIATED',\n  CONNECTION_ESTABLISHED: \"CONNECTION_ESTABLISHED\",\n  CONNECTION_LOST: \"CONNECTION_LOST\",\n  CONNECTION_BROKEN: \"CONNECTION_BROKEN\",\n  CONNECTION_ACK: \"CONNECTION_ACK\",\n  TASK_EXPIRING: \"TASK_EXPIRING\",\n  TASK_EXPIRED: \"TASK_EXPIRED\"\n};\nconst CONTENT_TYPE = {\n  transferSucceeded: 'application/vnd.amazonaws.connect.event.transfer.succeeded',\n  transferFailed: 'application/vnd.amazonaws.connect.event.transfer.failed',\n  transferInitiated: 'application/vnd.amazonaws.connect.event.transfer.initiated',\n  taskExpiring: 'application/vnd.amazonaws.connect.event.expire.warning',\n  taskExpired: 'application/vnd.amazonaws.connect.event.expire.complete'\n};\nconst CONTENT_TYPE_TO_EVENT_MAP = {\n  'application/vnd.amazonaws.connect.event.transfer.initiated': TASK_EVENTS.TRANSFER_INITIATED,\n  'application/vnd.amazonaws.connect.event.transfer.succeeded': TASK_EVENTS.TRANSFER_SUCCEEDED,\n  'application/vnd.amazonaws.connect.event.transfer.failed': TASK_EVENTS.TRANSFER_FAILED,\n  'application/vnd.amazonaws.connect.event.expire.warning': TASK_EVENTS.TASK_EXPIRING,\n  'application/vnd.amazonaws.connect.event.expire.complete': TASK_EVENTS.TASK_EXPIRED\n};\nconst EVENT = 'EVENT';\nconst MESSAGE = 'MESSAGE';\n\n//# sourceURL=webpack:///./src/constants.js?");

/***/ }),

/***/ "./src/core/agentApis.js":
/*!*******************************!*\
  !*** ./src/core/agentApis.js ***!
  \*******************************/
/*! exports provided: createTask, ReferenceType */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
eval("__webpack_require__.r(__webpack_exports__);\n/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, \"createTask\", function() { return createTask; });\n/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, \"ReferenceType\", function() { return ReferenceType; });\nconst ReferenceType = connect.makeEnum(['URL']);\n\nconst createTask = function (taskContact, callbacks) {\n  connect.assertNotNull(taskContact, 'Task contact object');\n  connect.assertNotNull(taskContact.name, 'Task name');\n  connect.assertNotNull(taskContact.endpoint, 'Task endpoint');\n  taskContact.idempotencyToken = AWS.util.uuid.v4();\n  delete taskContact.endpoint.endpointId;\n  var client = connect.core.getClient();\n  client.call(connect.ClientMethods.CREATE_TASK_CONTACT, taskContact, callbacks);\n};\n\n\n\n//# sourceURL=webpack:///./src/core/agentApis.js?");

/***/ }),

/***/ "./src/core/connectionHelpers/LpcConnectionHelper.js":
/*!***********************************************************!*\
  !*** ./src/core/connectionHelpers/LpcConnectionHelper.js ***!
  \***********************************************************/
/*! exports provided: default */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
eval("__webpack_require__.r(__webpack_exports__);\nconst ConnectionHelperStatus = {\n  NeverStarted: 'NeverStarted',\n  Starting: 'Starting',\n  Connected: 'Connected',\n  ConnectionLost: 'ConnectionLost',\n  Ended: 'Ended'\n};\nconst ConnectionHelperEvents = {\n  ConnectionLost: 'ConnectionLost',\n  ConnectionGained: 'ConnectionGained',\n  Ended: 'Ended',\n  IncomingMessage: 'IncomingMessage'\n};\n\nclass LpcConnectionHelper {\n  constructor(contactId, initialContactId, websocketManager) {\n    if (!LpcConnectionHelper.baseInstance) {\n      LpcConnectionHelper.baseInstance = new LPCConnectionHelperBase(websocketManager);\n    }\n\n    this.contactId = contactId;\n    this.initialContactId = initialContactId;\n    this.status = null;\n    this.eventBus = new connect.EventBus();\n    this.subscriptions = [LpcConnectionHelper.baseInstance.onEnded(this.handleEnded.bind(this)), LpcConnectionHelper.baseInstance.onConnectionGain(this.handleConnectionGain.bind(this)), LpcConnectionHelper.baseInstance.onConnectionLost(this.handleConnectionLost.bind(this)), LpcConnectionHelper.baseInstance.onMessage(this.handleMessage.bind(this))];\n  }\n\n  start() {\n    return LpcConnectionHelper.baseInstance.start();\n  }\n\n  end() {\n    this.eventBus.unsubscribeAll();\n    this.subscriptions.forEach(f => f.unsubscribe());\n    this.status = ConnectionHelperStatus.Ended;\n  }\n\n  getStatus() {\n    return this.status || LpcConnectionHelper.baseInstance.getStatus();\n  }\n\n  onEnded(handler) {\n    return this.eventBus.subscribe(ConnectionHelperEvents.Ended, handler);\n  }\n\n  handleEnded() {\n    this.eventBus.trigger(ConnectionHelperEvents.Ended, {});\n  }\n\n  onConnectionGain(handler) {\n    return this.eventBus.subscribe(ConnectionHelperEvents.ConnectionGained, handler);\n  }\n\n  handleConnectionGain() {\n    this.eventBus.trigger(ConnectionHelperEvents.ConnectionGained, {});\n  }\n\n  onConnectionLost(handler) {\n    return this.eventBus.subscribe(ConnectionHelperEvents.ConnectionLost, handler);\n  }\n\n  handleConnectionLost() {\n    this.eventBus.trigger(ConnectionHelperEvents.ConnectionLost, {});\n  }\n\n  onMessage(handler) {\n    return this.eventBus.subscribe(ConnectionHelperEvents.IncomingMessage, handler);\n  }\n\n  handleMessage(message) {\n    if (message.InitialContactId === this.initialContactId || message.ContactId === this.contactId) {\n      this.eventBus.trigger(ConnectionHelperEvents.IncomingMessage, message);\n    }\n  }\n\n}\n\nLpcConnectionHelper.baseInstance = null;\n\nclass LPCConnectionHelperBase {\n  constructor(websocketManager) {\n    this.status = ConnectionHelperStatus.NeverStarted;\n    this.eventBus = new connect.EventBus();\n    this.initWebsocketManager(websocketManager);\n  }\n\n  initWebsocketManager(websocketManager) {\n    this.websocketManager = websocketManager;\n    this.websocketManager.subscribeTopics(['aws/task']);\n    this.subscriptions = [this.websocketManager.onMessage('aws/task', this.handleMessage.bind(this)), this.websocketManager.onConnectionGain(this.handleConnectionGain.bind(this)), this.websocketManager.onConnectionLost(this.handleConnectionLost.bind(this)), this.websocketManager.onInitFailure(this.handleEnded.bind(this))];\n  }\n\n  start() {\n    if (this.status === ConnectionHelperStatus.NeverStarted) {\n      this.status = ConnectionHelperStatus.Starting;\n    }\n\n    return Promise.resolve();\n  }\n\n  onEnded(handler) {\n    return this.eventBus.subscribe(ConnectionHelperEvents.Ended, handler);\n  }\n\n  handleEnded() {\n    this.status = ConnectionHelperStatus.Ended;\n    this.eventBus.trigger(ConnectionHelperEvents.Ended, {});\n  }\n\n  onConnectionGain(handler) {\n    return this.eventBus.subscribe(ConnectionHelperEvents.ConnectionGained, handler);\n  }\n\n  handleConnectionGain() {\n    this.status = ConnectionHelperStatus.Connected;\n    this.eventBus.trigger(ConnectionHelperEvents.ConnectionGained, {});\n  }\n\n  onConnectionLost(handler) {\n    return this.eventBus.subscribe(ConnectionHelperEvents.ConnectionLost, handler);\n  }\n\n  handleConnectionLost() {\n    this.status = ConnectionHelperStatus.ConnectionLost;\n    this.eventBus.trigger(ConnectionHelperEvents.ConnectionLost, {});\n  }\n\n  onMessage(handler) {\n    return this.eventBus.subscribe(ConnectionHelperEvents.IncomingMessage, handler);\n  }\n\n  handleMessage(message) {\n    let parsedMessage;\n\n    try {\n      parsedMessage = JSON.parse(message.content);\n      this.eventBus.trigger(ConnectionHelperEvents.IncomingMessage, parsedMessage);\n    } catch (e) {\n      connect.getLog().error(`Wrong message format: %s`, message);\n    }\n  }\n\n  getStatus() {\n    return this.status;\n  }\n\n}\n\n/* harmony default export */ __webpack_exports__[\"default\"] = (LpcConnectionHelper);\n\n//# sourceURL=webpack:///./src/core/connectionHelpers/LpcConnectionHelper.js?");

/***/ }),

/***/ "./src/core/taskController.js":
/*!************************************!*\
  !*** ./src/core/taskController.js ***!
  \************************************/
/*! exports provided: TaskController */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
eval("__webpack_require__.r(__webpack_exports__);\n/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, \"TaskController\", function() { return TaskController; });\n/* harmony import */ var _connectionHelpers_LpcConnectionHelper__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./connectionHelpers/LpcConnectionHelper */ \"./src/core/connectionHelpers/LpcConnectionHelper.js\");\n/* harmony import */ var _constants__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../constants */ \"./src/constants.js\");\n\n\n\nclass TaskController {\n  constructor(args) {\n    this.pubsub = new connect.EventBus();\n    this.initialContactId = args.initialContactId;\n    this.contactId = args.contactId;\n    this.websocketManager = args.websocketManager;\n  }\n\n  subscribe(eventName, callback) {\n    this.pubsub.subscribe(eventName, callback);\n    connect.getLog().info(connect.LogComponent.TASK, `Subscribed successfully to eventName: %s`, eventName);\n  }\n\n  connect() {\n    return this._initConnectionHelper().then(this._onConnectSuccess.bind(this), this._onConnectFailure.bind(this));\n  }\n\n  getTaskDetails() {\n    return {\n      initialContactId: this.initialContactId,\n      contactId: this.contactId\n    };\n  }\n\n  unsubscribeAll() {\n    this.pubsub.unsubscribeAll();\n    this.connectionHelper.end();\n  }\n\n  _triggerEvent(eventName, eventData) {\n    connect.getLog().debug(connect.LogComponent.TASK, 'Triggering event for subscribers: %s', eventName).withObject({\n      data: eventData,\n      taskDetails: this.getTaskDetails()\n    });\n    this.pubsub.trigger(eventName, eventData);\n  }\n\n  _onConnectSuccess(response) {\n    connect.getLog().info(connect.LogComponent.TASK, 'Connect successful!');\n    const responseObject = {\n      _debug: response,\n      connectSuccess: true,\n      connectCalled: true\n    };\n\n    this._triggerEvent(_constants__WEBPACK_IMPORTED_MODULE_1__[\"TASK_EVENTS\"].CONNECTION_ESTABLISHED, responseObject);\n\n    return responseObject;\n  }\n\n  _onConnectFailure(error) {\n    const errorObject = {\n      _debug: error,\n      connectSuccess: false,\n      connectCalled: true,\n      metadata: this.sessionMetadata\n    };\n    connect.getLog().error(connect.LogComponent.TASK, 'Connect Failed').withException(errorObject);\n    return Promise.reject(errorObject);\n  }\n\n  _initConnectionHelper() {\n    this.connectionHelper = new _connectionHelpers_LpcConnectionHelper__WEBPACK_IMPORTED_MODULE_0__[\"default\"](this.contactId, this.initialContactId, this.websocketManager);\n    this.connectionHelper.onEnded(this._handleEndedConnection.bind(this));\n    this.connectionHelper.onConnectionLost(this._handleLostConnection.bind(this));\n    this.connectionHelper.onConnectionGain(this._handleGainedConnection.bind(this));\n    this.connectionHelper.onMessage(this._handleIncomingMessage.bind(this));\n    return this.connectionHelper.start();\n  }\n\n  _handleEndedConnection(eventData) {\n    this._triggerEvent(_constants__WEBPACK_IMPORTED_MODULE_1__[\"TASK_EVENTS\"].CONNECTION_BROKEN, eventData);\n  }\n\n  _handleGainedConnection(eventData) {\n    this._triggerEvent(_constants__WEBPACK_IMPORTED_MODULE_1__[\"TASK_EVENTS\"].CONNECTION_ESTABLISHED, eventData);\n  }\n\n  _handleLostConnection(eventData) {\n    this._triggerEvent(_constants__WEBPACK_IMPORTED_MODULE_1__[\"TASK_EVENTS\"].CONNECTION_LOST, eventData);\n  }\n\n  _handleIncomingMessage(incomingData) {\n    const eventType = incomingData.ContentType;\n\n    if (_constants__WEBPACK_IMPORTED_MODULE_1__[\"CONTENT_TYPE_TO_EVENT_MAP\"][eventType]) {\n      this._triggerEvent(_constants__WEBPACK_IMPORTED_MODULE_1__[\"CONTENT_TYPE_TO_EVENT_MAP\"][eventType], incomingData);\n    }\n\n    this._triggerEvent(_constants__WEBPACK_IMPORTED_MODULE_1__[\"TASK_EVENTS\"].INCOMING_MESSAGE, incomingData);\n  }\n\n}\n\n\n\n//# sourceURL=webpack:///./src/core/taskController.js?");

/***/ }),

/***/ "./src/core/taskSession.js":
/*!*********************************!*\
  !*** ./src/core/taskSession.js ***!
  \*********************************/
/*! exports provided: TaskSessionObject, TaskSession */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
eval("__webpack_require__.r(__webpack_exports__);\n/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, \"TaskSessionObject\", function() { return TaskSessionObject; });\n/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, \"TaskSession\", function() { return TaskSession; });\n/* harmony import */ var _taskController__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./taskController */ \"./src/core/taskController.js\");\n/* harmony import */ var _constants__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../constants */ \"./src/constants.js\");\n\n\n\nclass TaskSession {\n  constructor(controller) {\n    this.controller = controller;\n  }\n\n  onMessage(callback) {\n    this.controller.subscribe(_constants__WEBPACK_IMPORTED_MODULE_1__[\"TASK_EVENTS\"].INCOMING_MESSAGE, callback);\n  }\n\n  onTransferSucceeded(callback) {\n    this.controller.subscribe(_constants__WEBPACK_IMPORTED_MODULE_1__[\"TASK_EVENTS\"].TRANSFER_SUCCEEDED, callback);\n  }\n\n  onTransferFailed(callback) {\n    this.controller.subscribe(_constants__WEBPACK_IMPORTED_MODULE_1__[\"TASK_EVENTS\"].TRANSFER_FAILED, callback);\n  }\n\n  onTransferInitiated(callback) {\n    this.controller.subscribe(_constants__WEBPACK_IMPORTED_MODULE_1__[\"TASK_EVENTS\"].TRANSFER_INITIATED, callback);\n  }\n\n  onTaskExpiring(callback) {\n    this.controller.subscribe(_constants__WEBPACK_IMPORTED_MODULE_1__[\"TASK_EVENTS\"].TASK_EXPIRING, callback);\n  }\n\n  onTaskExpired(callback) {\n    this.controller.subscribe(_constants__WEBPACK_IMPORTED_MODULE_1__[\"TASK_EVENTS\"].TASK_EXPIRED, callback);\n  }\n\n  onConnectionBroken(callback) {\n    this.controller.subscribe(_constants__WEBPACK_IMPORTED_MODULE_1__[\"TASK_EVENTS\"].CONNECTION_BROKEN, callback);\n  }\n\n  onConnectionEstablished(callback) {\n    this.controller.subscribe(_constants__WEBPACK_IMPORTED_MODULE_1__[\"TASK_EVENTS\"].CONNECTION_ESTABLISHED, callback);\n  }\n\n  connect(args) {\n    return this.controller.connect(args);\n  }\n\n  cleanUp() {\n    this.controller.unsubscribeAll();\n  }\n\n}\n\nconst TaskSessionObject = {\n  create: args => {\n    const taskController = new _taskController__WEBPACK_IMPORTED_MODULE_0__[\"TaskController\"](args);\n    return new TaskSession(taskController);\n  }\n};\n\n\n//# sourceURL=webpack:///./src/core/taskSession.js?");

/***/ }),

/***/ "./src/index.js":
/*!**********************!*\
  !*** ./src/index.js ***!
  \**********************/
/*! exports provided: TaskSession */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
eval("__webpack_require__.r(__webpack_exports__);\n/* WEBPACK VAR INJECTION */(function(global) {/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, \"TaskSession\", function() { return TaskSession; });\n/* harmony import */ var _core_taskSession__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./core/taskSession */ \"./src/core/taskSession.js\");\n/* harmony import */ var _core_agentApis__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./core/agentApis */ \"./src/core/agentApis.js\");\n\n\nglobal.connect = global.connect || {};\nconnect.TaskSession = _core_taskSession__WEBPACK_IMPORTED_MODULE_0__[\"TaskSessionObject\"];\nif (!connect.Agent.prototype.createTask) connect.Agent.prototype.createTask = _core_agentApis__WEBPACK_IMPORTED_MODULE_1__[\"createTask\"];\nconnect.ReferenceType = _core_agentApis__WEBPACK_IMPORTED_MODULE_1__[\"ReferenceType\"];\nconst TaskSession = _core_taskSession__WEBPACK_IMPORTED_MODULE_0__[\"TaskSessionObject\"];\n/* WEBPACK VAR INJECTION */}.call(this, __webpack_require__(/*! ./../node_modules/webpack/buildin/global.js */ \"./node_modules/webpack/buildin/global.js\")))\n\n//# sourceURL=webpack:///./src/index.js?");

/***/ })

/******/ });