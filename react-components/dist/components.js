(function webpackUniversalModuleDefinition(root, factory) {
	if(typeof exports === 'object' && typeof module === 'object')
		module.exports = factory(require("highlight.js"), require("react"), require("react-jss"));
	else if(typeof define === 'function' && define.amd)
		define(["highlight.js", "react", "react-jss"], factory);
	else {
		var a = typeof exports === 'object' ? factory(require("highlight.js"), require("react"), require("react-jss")) : factory(root["highlight.js"], root["react"], root["react-jss"]);
		for(var i in a) (typeof exports === 'object' ? exports : root)[i] = a[i];
	}
})(this, (__WEBPACK_EXTERNAL_MODULE__257__, __WEBPACK_EXTERNAL_MODULE__155__, __WEBPACK_EXTERNAL_MODULE__258__) => {
return /******/ (() => { // webpackBootstrap
/******/ 	var __webpack_modules__ = ({

/***/ 694
(module, __unused_webpack_exports, __webpack_require__) {

"use strict";
/**
 * Copyright (c) 2013-present, Facebook, Inc.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */



var ReactPropTypesSecret = __webpack_require__(925);

function emptyFunction() {}
function emptyFunctionWithReset() {}
emptyFunctionWithReset.resetWarningCache = emptyFunction;

module.exports = function() {
  function shim(props, propName, componentName, location, propFullName, secret) {
    if (secret === ReactPropTypesSecret) {
      // It is still safe when called from React.
      return;
    }
    var err = new Error(
      'Calling PropTypes validators directly is not supported by the `prop-types` package. ' +
      'Use PropTypes.checkPropTypes() to call them. ' +
      'Read more at http://fb.me/use-check-prop-types'
    );
    err.name = 'Invariant Violation';
    throw err;
  };
  shim.isRequired = shim;
  function getShim() {
    return shim;
  };
  // Important!
  // Keep this list in sync with production version in `./factoryWithTypeCheckers.js`.
  var ReactPropTypes = {
    array: shim,
    bigint: shim,
    bool: shim,
    func: shim,
    number: shim,
    object: shim,
    string: shim,
    symbol: shim,

    any: shim,
    arrayOf: getShim,
    element: shim,
    elementType: shim,
    instanceOf: getShim,
    node: shim,
    objectOf: getShim,
    oneOf: getShim,
    oneOfType: getShim,
    shape: getShim,
    exact: getShim,

    checkPropTypes: emptyFunctionWithReset,
    resetWarningCache: emptyFunction
  };

  ReactPropTypes.PropTypes = ReactPropTypes;

  return ReactPropTypes;
};


/***/ },

/***/ 556
(module, __unused_webpack_exports, __webpack_require__) {

/**
 * Copyright (c) 2013-present, Facebook, Inc.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */

if (false) // removed by dead control flow
{ var throwOnDirectAccess, ReactIs; } else {
  // By explicitly using `prop-types` you are opting into new production behavior.
  // http://fb.me/prop-types-in-prod
  module.exports = __webpack_require__(694)();
}


/***/ },

/***/ 925
(module) {

"use strict";
/**
 * Copyright (c) 2013-present, Facebook, Inc.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */



var ReactPropTypesSecret = 'SECRET_DO_NOT_PASS_THIS_OR_YOU_WILL_BE_FIRED';

module.exports = ReactPropTypesSecret;


/***/ },

/***/ 257
(module) {

"use strict";
module.exports = __WEBPACK_EXTERNAL_MODULE__257__;

/***/ },

/***/ 155
(module) {

"use strict";
module.exports = __WEBPACK_EXTERNAL_MODULE__155__;

/***/ },

/***/ 258
(module) {

"use strict";
module.exports = __WEBPACK_EXTERNAL_MODULE__258__;

/***/ },

/***/ 942
(module, exports) {

var __WEBPACK_AMD_DEFINE_ARRAY__, __WEBPACK_AMD_DEFINE_RESULT__;/*!
	Copyright (c) 2018 Jed Watson.
	Licensed under the MIT License (MIT), see
	http://jedwatson.github.io/classnames
*/
/* global define */

(function () {
	'use strict';

	var hasOwn = {}.hasOwnProperty;

	function classNames () {
		var classes = '';

		for (var i = 0; i < arguments.length; i++) {
			var arg = arguments[i];
			if (arg) {
				classes = appendClass(classes, parseValue(arg));
			}
		}

		return classes;
	}

	function parseValue (arg) {
		if (typeof arg === 'string' || typeof arg === 'number') {
			return arg;
		}

		if (typeof arg !== 'object') {
			return '';
		}

		if (Array.isArray(arg)) {
			return classNames.apply(null, arg);
		}

		if (arg.toString !== Object.prototype.toString && !arg.toString.toString().includes('[native code]')) {
			return arg.toString();
		}

		var classes = '';

		for (var key in arg) {
			if (hasOwn.call(arg, key) && arg[key]) {
				classes = appendClass(classes, key);
			}
		}

		return classes;
	}

	function appendClass (value, newClass) {
		if (!newClass) {
			return value;
		}
	
		if (value) {
			return value + ' ' + newClass;
		}
	
		return value + newClass;
	}

	if ( true && module.exports) {
		classNames.default = classNames;
		module.exports = classNames;
	} else if (true) {
		// register as 'classnames', consistent with npm package name
		!(__WEBPACK_AMD_DEFINE_ARRAY__ = [], __WEBPACK_AMD_DEFINE_RESULT__ = (function () {
			return classNames;
		}).apply(exports, __WEBPACK_AMD_DEFINE_ARRAY__),
		__WEBPACK_AMD_DEFINE_RESULT__ !== undefined && (module.exports = __WEBPACK_AMD_DEFINE_RESULT__));
	} else // removed by dead control flow
{}
}());


/***/ }

/******/ 	});
/************************************************************************/
/******/ 	// The module cache
/******/ 	var __webpack_module_cache__ = {};
/******/ 	
/******/ 	// The require function
/******/ 	function __webpack_require__(moduleId) {
/******/ 		// Check if module is in cache
/******/ 		var cachedModule = __webpack_module_cache__[moduleId];
/******/ 		if (cachedModule !== undefined) {
/******/ 			return cachedModule.exports;
/******/ 		}
/******/ 		// Create a new module (and put it into the cache)
/******/ 		var module = __webpack_module_cache__[moduleId] = {
/******/ 			// no module.id needed
/******/ 			// no module.loaded needed
/******/ 			exports: {}
/******/ 		};
/******/ 	
/******/ 		// Execute the module function
/******/ 		__webpack_modules__[moduleId](module, module.exports, __webpack_require__);
/******/ 	
/******/ 		// Return the exports of the module
/******/ 		return module.exports;
/******/ 	}
/******/ 	
/************************************************************************/
/******/ 	/* webpack/runtime/compat get default export */
/******/ 	// getDefaultExport function for compatibility with non-harmony modules
/******/ 	__webpack_require__.n = (module) => {
/******/ 		var getter = module && module.__esModule ?
/******/ 			() => (module['default']) :
/******/ 			() => (module);
/******/ 		__webpack_require__.d(getter, { a: getter });
/******/ 		return getter;
/******/ 	};
/******/ 	
/******/ 	/* webpack/runtime/define property getters */
/******/ 	// define getter/value functions for harmony exports
/******/ 	__webpack_require__.d = (exports, definition) => {
/******/ 		for(var key in definition) {
/******/ 			if(__webpack_require__.o(definition, key) && !__webpack_require__.o(exports, key)) {
/******/ 				Object.defineProperty(exports, key, { enumerable: true, get: definition[key] });
/******/ 			}
/******/ 		}
/******/ 	};
/******/ 	
/******/ 	/* webpack/runtime/hasOwnProperty shorthand */
/******/ 	__webpack_require__.o = (obj, prop) => (Object.prototype.hasOwnProperty.call(obj, prop));
/******/ 	
/******/ 	/* webpack/runtime/make namespace object */
/******/ 	// define __esModule on exports
/******/ 	__webpack_require__.r = (exports) => (Object.defineProperties(exports, { [Symbol.toStringTag]: { value: 'Module' }, __esModule: { value: true } }));
/******/ 	
/************************************************************************/
let __webpack_exports__ = {};
// This entry needs to be wrapped in an IIFE because it needs to be in strict mode.
(() => {
"use strict";
// ESM COMPAT FLAG
__webpack_require__.r(__webpack_exports__);

// EXPORTS
__webpack_require__.d(__webpack_exports__, {
  AJButton: () => (/* reexport */ src_AJButton),
  AJButtonGroup: () => (/* reexport */ src_AJButtonGroup),
  AJCodeSnippet: () => (/* reexport */ src_AJCodeSnippet),
  AJContainedButton: () => (/* reexport */ src_AJContainedButton),
  AJLoadingDots: () => (/* reexport */ src_AJLoadingDots),
  AJMobileHamburger: () => (/* reexport */ src_AJMobileHamburger),
  AJModal: () => (/* reexport */ src_AJModal),
  AJNavCircle: () => (/* reexport */ src_AJNavCircle),
  AJNavList: () => (/* reexport */ src_AJNavList),
  AJNavTextCircle: () => (/* reexport */ src_AJNavTextCircle),
  AJNotificationCircle: () => (/* reexport */ src_AJNotificationCircle),
  AJOutlinedButton: () => (/* reexport */ src_AJOutlinedButton),
  AJRadioButton: () => (/* reexport */ src_AJRadioButton),
  AJResponsiveGrid: () => (/* reexport */ src_AJResponsiveGrid),
  AJSelect: () => (/* reexport */ src_AJSelect),
  AJSwitch: () => (/* reexport */ src_AJSwitch),
  AJSwitchIcon: () => (/* reexport */ src_AJSwitchIcon),
  AJTag: () => (/* reexport */ src_AJTag),
  AJTagImage: () => (/* reexport */ src_AJTagImage),
  AJTextButton: () => (/* reexport */ src_AJTextButton),
  AJTextCard: () => (/* reexport */ src_AJTextCard)
});

// EXTERNAL MODULE: external "react"
var external_react_ = __webpack_require__(155);
var external_react_default = /*#__PURE__*/__webpack_require__.n(external_react_);
// EXTERNAL MODULE: ./node_modules/prop-types/index.js
var prop_types = __webpack_require__(556);
var prop_types_default = /*#__PURE__*/__webpack_require__.n(prop_types);
;// ./components/src/AJButton/AJButton.js
/**
 * Wrapper component for buttons of multiple different types.  AJButton can be used instead of
 * AJContainedButton, AJOutlinedButton, and AJTextButton.
 * @author Andrew Jarombek
 * @since 1/12/2020
 */





/**
 * Component for a button which can be one of many different types.
 * @param type Whether the button is contained, outlined, or only text.
 * @param children The contents of the button.
 * @param onClick An action that occurs when the button is clicked.
 * @param disabled Whether the button is clickable or not.
 * @param ref A ref forwarded through the component to the Button components.
 * @param className Custom class attribute(s) attached to the component.
 * @return {*} React elements representing a contained, outlined, or text button.
 */
// eslint-disable-next-line react/display-name
var AJButton = /*#__PURE__*/(0,external_react_.forwardRef)(function (_ref, ref) {
  var type = _ref.type,
    children = _ref.children,
    onClick = _ref.onClick,
    _ref$disabled = _ref.disabled,
    disabled = _ref$disabled === void 0 ? false : _ref$disabled,
    className = _ref.className;
  switch (type) {
    case 'contained':
      return /*#__PURE__*/external_react_default().createElement(src_AJContainedButton, {
        onClick: onClick,
        disabled: disabled,
        ref: ref,
        className: className
      }, children);
    case 'outlined':
      return /*#__PURE__*/external_react_default().createElement(src_AJOutlinedButton, {
        onClick: onClick,
        disabled: disabled,
        ref: ref,
        className: className
      }, children);
    case 'text':
      return /*#__PURE__*/external_react_default().createElement(src_AJTextButton, {
        onClick: onClick,
        disabled: disabled,
        ref: ref,
        className: className
      }, children);
    default:
      return null;
  }
});
AJButton.propTypes = {
  type: prop_types_default().oneOf(['contained', 'outlined', 'text']).isRequired,
  children: (prop_types_default()).node.isRequired,
  onClick: (prop_types_default()).func,
  disabled: (prop_types_default()).bool,
  className: (prop_types_default()).string
};
/* harmony default export */ const AJButton_AJButton = (AJButton);
;// ./components/src/AJButton/index.js

/* harmony default export */ const src_AJButton = (AJButton_AJButton);
;// ./components/src/AJButtonGroup/styles.js
/**
 * Stylesheet for the AJButtonGroup component using JSS.
 * Author: Andrew Jarombek
 * Date: 10/23/2020
 */

/* harmony default export */ const styles = ({
  buttonGroup: {
    '& > div:not(:first-child):not(:last-child)': {
      borderRadius: 0
    },
    '& > div:nth-child(n + 1)': {
      marginLeft: '2px'
    },
    '& > div:first-child': {
      borderRadius: '4px 0 0 4px'
    },
    '& > div:last-child': {
      borderRadius: '0 4px 4px 0'
    }
  }
});
// EXTERNAL MODULE: external "react-jss"
var external_react_jss_ = __webpack_require__(258);
// EXTERNAL MODULE: ./node_modules/classnames/index.js
var classnames = __webpack_require__(942);
var classnames_default = /*#__PURE__*/__webpack_require__.n(classnames);
;// ./components/src/AJButtonGroup/AJButtonGroup.js
/**
 * Grouping of AJButton components.
 * @author Andrew Jarombek
 * @since 10/23/2020
 */






var useStyles = (0,external_react_jss_.createUseStyles)(styles);
var AJButtonGroup = function AJButtonGroup(_ref) {
  var children = _ref.children,
    className = _ref.className;
  var classes = useStyles();
  return /*#__PURE__*/external_react_default().createElement("div", {
    className: classnames_default()(classes.buttonGroup, className)
  }, children);
};
AJButtonGroup.propTypes = {
  className: (prop_types_default()).string
};
/* harmony default export */ const AJButtonGroup_AJButtonGroup = (AJButtonGroup);
;// ./components/src/AJButtonGroup/index.js

/* harmony default export */ const src_AJButtonGroup = (AJButtonGroup_AJButtonGroup);
// EXTERNAL MODULE: external "highlight.js"
var external_highlight_js_ = __webpack_require__(257);
var external_highlight_js_default = /*#__PURE__*/__webpack_require__.n(external_highlight_js_);
;// ./node_modules/@babel/runtime/helpers/esm/typeof.js
function _typeof(o) {
  "@babel/helpers - typeof";

  return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) {
    return typeof o;
  } : function (o) {
    return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o;
  }, _typeof(o);
}

;// ./node_modules/@babel/runtime/helpers/esm/toPrimitive.js

function toPrimitive(t, e) {
  if ("object" != _typeof(t) && "function" != typeof t || !t) return t;
  for (var i, o, r = toPrimitive.call, n = "undefined" != typeof Symbol && null != (i = t[Symbol.toPrimitive]), f = n ? 1 : 2; f--;) if ((n || "function" == typeof (i = "string" === e == !f ? t.valueOf : t.toString)) && ("object" != _typeof(o = n ? r.call(i, t, e || "default") : r.call(i, t)) && "function" != typeof o || !o)) return o;
  throw new TypeError(n ? "@@toPrimitive must return a primitive value." : "Cannot convert object to primitive value");
}

;// ./node_modules/@babel/runtime/helpers/esm/toPropertyKey.js


function toPropertyKey(t) {
  var i = toPrimitive(t, "string");
  return "symbol" == _typeof(i) ? i : i + "";
}

;// ./node_modules/@babel/runtime/helpers/esm/defineProperty.js

function _defineProperty(e, r, t) {
  return (r = toPropertyKey(r)) in e ? Object.defineProperty(e, r, {
    value: t,
    enumerable: !0,
    configurable: !0,
    writable: !0
  }) : e[r] = t, e;
}

;// ./components/src/AJCodeSnippet/styles.js

/**
 * Stylesheet for the AJCodeSnippet component using JSS.
 * Author: Andrew Jarombek
 * Date: 12/30/2019
 */

/* harmony default export */ const AJCodeSnippet_styles = ({
  hljs: {
    display: 'block',
    overflowX: 'auto',
    padding: '16px 8px 16px 16px',
    color: '#ddd',
    fontSize: '18px',
    whiteSpace: 'pre',
    lineHeight: 1.4,
    borderRadius: '2px',
    backgroundColor: '#333',
    transition: 'all .4s ease',
    boxShadow: '0 1px 3px rgba(170, 170, 170, 0.1)',
    '-webkit-overflow-scrolling': 'touch',
    '-webkit-transition': 'revert',
    '&:hover': {
      boxShadow: '0 1px 3px rgba(170, 170, 170, 0.8)'
    },
    '&:before': _defineProperty(_defineProperty({
      content: 'attr(title)',
      display: 'block',
      fontSize: '14px',
      color: '#aaa',
      position: 'sticky',
      left: '90%',
      "float": 'right'
    }, '@media screen and (max-width: 700px)', {
      marginRight: '5px',
      left: '88%'
    }), '@media screen and (max-width: 480px)', {
      marginRight: '10px',
      left: '85%'
    }),
    '& .hljs-comment, & .hljs-quote': {
      color: '#5c6370',
      fontStyle: 'italic'
    },
    '& .hljs-doctag, & .hljs-keyword, & .hljs-formula': {
      color: '#c678dd'
    },
    '& .hljs-section, & .hljs-name, & .hljs-selector-tag, & .hljs-deletion, & .hljs-subst': {
      color: '#e06c75'
    },
    '& .hljs-literal': {
      color: '#56b6c2'
    },
    '& .hljs-string, & .hljs-regexp, & .hljs-addition, & .hljs-attribute, & .hljs-meta-string': {
      color: '#98c379'
    },
    '& .hljs-built_in, & .hljs-class .hljs-title': {
      color: '#e6c07b'
    },
    '& .hljs-attr, & .hljs-variable, & .hljs-template-variable, & .hljs-type': {
      color: '#d19a66'
    },
    '& .hljs-selector-class, & .hljs-selector-attr, & .hljs-selector-pseudo, & .hljs-number': {
      color: '#d19a66'
    },
    '& .hljs-symbol, & .hljs-bullet, & .hljs-link, & .hljs-meta, & .hljs-selector-id': {
      color: '#61aeee'
    },
    '& .hljs-title': {
      color: '#61aeee'
    },
    '& .hljs-emphasis': {
      fontStyle: 'italic'
    },
    '& .hljs-strong': {
      fontWeight: 'bold'
    },
    '& .hljs-link': {
      textDecoration: 'underline'
    }
  }
});
;// ./components/src/AJCodeSnippet/AJCodeSnippet.js
/**
 * Reusable code snippet component for displaying code with syntax highlighting.
 * @author Andrew Jarombek
 * @since 12/30/2019
 */







var AJCodeSnippet_useStyles = (0,external_react_jss_.createUseStyles)(AJCodeSnippet_styles);

/**
 * Component representing a snippet of code from one of multiple different languages.  The code is
 * syntax highlighted with the help of highlight.js.
 * @param children The code the is displayed in the code snippet.
 * @param language The language that the code is written in.  The language determines how the code
 * is syntax highlighted.
 * @param className Custom class attribute(s) attached to the component.
 * @return {*} React elements that represent a snippet of code.
 * @constructor
 */
var AJCodeSnippet = function AJCodeSnippet(_ref) {
  var children = _ref.children,
    language = _ref.language,
    className = _ref.className;
  var classes = AJCodeSnippet_useStyles();
  var languages = {
    javascript: {
      title: 'JavaScript',
      name: 'javascript',
      className: 'javascript'
    },
    java: {
      title: 'Java',
      name: 'java',
      className: 'java'
    }
  };
  var lang = languages[language] || languages.javascript;
  if (!language) {
    lang.title = '';
  }
  var codeRef = (0,external_react_.useRef)(null);
  (0,external_react_.useEffect)(function () {
    external_highlight_js_default().highlightElement(codeRef.current);
  }, []);
  return /*#__PURE__*/external_react_default().createElement("div", {
    className: classnames_default()('aj-code-snippet', className)
  }, /*#__PURE__*/external_react_default().createElement("code", {
    title: lang.title,
    className: classnames_default()(lang.className, classes.hljs),
    ref: codeRef
  }, children));
};
AJCodeSnippet.propTypes = {
  children: (prop_types_default()).node.isRequired,
  language: prop_types_default().oneOf(['java', 'javascript']),
  className: (prop_types_default()).string
};
/* harmony default export */ const AJCodeSnippet_AJCodeSnippet = (AJCodeSnippet);
;// ./components/src/AJCodeSnippet/index.js

/* harmony default export */ const src_AJCodeSnippet = (AJCodeSnippet_AJCodeSnippet);
;// ./components/src/AJContainedButton/styles.js
/**
 * Stylesheet for the AJContainedButton component using JSS.
 * Author: Andrew Jarombek
 * Date: 1/12/2020
 */

/* harmony default export */ const AJContainedButton_styles = ({
  ajContainedButton: {
    padding: '10px',
    transition: 'background-color 0.25s ease',
    borderRadius: '4px',
    '& button': {
      backgroundColor: 'transparent'
    }
  },
  ajContainedButtonEnabled: {
    backgroundColor: '#bbb',
    '&:active': {
      backgroundColor: '#ccc'
    },
    '& button': {
      color: '#555',
      transition: 'color 0.25s ease',
      '&:active': {
        color: '#222'
      }
    }
  },
  ajContainedButtonDisabled: {
    backgroundColor: '#eee',
    '& button': {
      color: '#999'
    }
  }
});
;// ./components/src/AJBaseButton/styles.js
/**
 * Stylesheet for the AJBaseButton component using JSS.
 * Author: Andrew Jarombek
 * Date: 1/10/2020
 */

/* harmony default export */ const AJBaseButton_styles = ({
  ajBaseButton: {
    display: 'inline-block',
    cursor: 'pointer',
    '& button': {
      border: 'none'
    },
    '&:focus, & > button:focus': {
      outline: 'none'
    }
  },
  ajBaseButtonEnabled: {
    cursor: 'pointer',
    '& button': {
      cursor: 'pointer'
    }
  },
  ajBaseButtonDisabled: {
    cursor: 'not-allowed',
    '& button': {
      cursor: 'not-allowed'
    }
  }
});
;// ./components/src/AJBaseButton/AJBaseButton.js
/**
 * Generic base button component that other specialized buttons are built upon.
 * @author Andrew Jarombek
 * @since 1/10/2020
 */






var AJBaseButton_useStyles = (0,external_react_jss_.createUseStyles)(AJBaseButton_styles);

/**
 * Component for a generic button.
 * @param children The contents of the button.
 * @param onClick An action that occurs when the button is clicked.
 * @param disabled Whether the button is clickable or not.
 * @param enabledClasses Classes applied to the button when it is enabled.
 * @param disabledClasses Classes applied to the button when it is disabled.
 * @param className Custom class attribute(s) attached to the component.
 * @param ref A ref forwarded through the component to the <div> DOM element.
 * @return {*} React elements representing a text button.
 */
// eslint-disable-next-line react/display-name
var AJBaseButton = /*#__PURE__*/(0,external_react_.forwardRef)(function (_ref, ref) {
  var children = _ref.children,
    onClick = _ref.onClick,
    disabledClasses = _ref.disabledClasses,
    enabledClasses = _ref.enabledClasses,
    _ref$disabled = _ref.disabled,
    disabled = _ref$disabled === void 0 ? false : _ref$disabled,
    className = _ref.className;
  var classes = AJBaseButton_useStyles();
  var finalClassNames = disabled ? classnames_default()(classes.ajBaseButton, classes.ajBaseButtonDisabled, disabledClasses, className) : classnames_default()(classes.ajBaseButton, classes.ajBaseButtonEnabled, enabledClasses, className);
  var onClickAction = disabled ? null : onClick;
  return /*#__PURE__*/external_react_default().createElement("div", {
    className: finalClassNames,
    onClick: onClickAction,
    ref: ref
  }, /*#__PURE__*/external_react_default().createElement("button", {
    type: "button",
    disabled: disabled
  }, children));
});
AJBaseButton.propTypes = {
  children: (prop_types_default()).node.isRequired,
  onClick: (prop_types_default()).func,
  disabled: (prop_types_default()).bool,
  enabledClasses: (prop_types_default()).array,
  disabledClasses: (prop_types_default()).array,
  className: (prop_types_default()).string
};
/* harmony default export */ const AJBaseButton_AJBaseButton = (AJBaseButton);
;// ./components/src/AJContainedButton/AJContainedButton.js
/**
 * Reusable contained button component.
 * @author Andrew Jarombek
 * @since 1/12/2020
 */






var AJContainedButton_useStyles = (0,external_react_jss_.createUseStyles)(AJContainedButton_styles);

/**
 * Component for a button that displays text and is contained within a solid color.
 * @param children The contents of the button.
 * @param onClick An action that occurs when the button is clicked.
 * @param disabled Whether the button is clickable or not.
 * @param className Custom class attribute(s) attached to the component.
 * @param ref A ref forwarded through the component to the AJBaseButton component.
 * @return {*} React elements representing a contained button.
 */
// eslint-disable-next-line react/display-name
var AJContainedButton = /*#__PURE__*/(0,external_react_.forwardRef)(function (_ref, ref) {
  var children = _ref.children,
    onClick = _ref.onClick,
    _ref$disabled = _ref.disabled,
    disabled = _ref$disabled === void 0 ? false : _ref$disabled,
    className = _ref.className;
  var classes = AJContainedButton_useStyles();
  var enabledClasses = ['aj-contained-button', classes.ajContainedButton, classes.ajContainedButtonEnabled];
  var disabledClasses = ['aj-contained-button', classes.ajContainedButton, classes.ajContainedButtonDisabled];
  return /*#__PURE__*/external_react_default().createElement(AJBaseButton_AJBaseButton, {
    onClick: onClick,
    disabled: disabled,
    enabledClasses: enabledClasses,
    disabledClasses: disabledClasses,
    className: className,
    ref: ref
  }, children);
});
AJContainedButton.propTypes = {
  children: (prop_types_default()).node.isRequired,
  onClick: (prop_types_default()).func,
  disabled: (prop_types_default()).bool,
  className: (prop_types_default()).string
};
/* harmony default export */ const AJContainedButton_AJContainedButton = (AJContainedButton);
;// ./components/src/AJContainedButton/index.js

/* harmony default export */ const src_AJContainedButton = (AJContainedButton_AJContainedButton);
;// ./components/src/AJLoadingDots/styles.js
/* harmony default export */ const AJLoadingDots_styles = ({
  container: {
    display: 'grid',
    gridTemplateColumns: 'repeat(3, 1fr)',
    gridTemplateRows: '100%'
  },
  circle: {
    backgroundColor: '#333',
    width: 40,
    height: 40,
    borderRadius: '50%',
    margin: 5,
    opacity: 0,
    animation: '$fade 1s infinite'
  },
  first: {
    animationDelay: '0s'
  },
  second: {
    animationDelay: '0.25s'
  },
  third: {
    animationDelay: '0.5s'
  },
  '@keyframes fade': {
    '0%': {
      opacity: 0
    },
    '20%': {
      opacity: 1
    },
    '100%': {
      opacity: 0
    }
  }
});
;// ./components/src/AJLoadingDots/AJLoadingDots.js
/**
 * Reusable loading component which displays three horizontal dots.
 * @author Andrew Jarombek
 * @since 8/14/2020
 */






var AJLoadingDots_useStyles = (0,external_react_jss_.createUseStyles)(AJLoadingDots_styles);
var AJLoadingDots = function AJLoadingDots(_ref) {
  var className = _ref.className;
  var classes = AJLoadingDots_useStyles();
  return /*#__PURE__*/external_react_default().createElement("div", {
    className: classnames_default()('aj-loading-dots', classes.container, className)
  }, /*#__PURE__*/external_react_default().createElement("div", {
    className: classnames_default()('aj-loading-circle', classes.circle, classes.first)
  }), /*#__PURE__*/external_react_default().createElement("div", {
    className: classnames_default()('aj-loading-circle', classes.circle, classes.second)
  }), /*#__PURE__*/external_react_default().createElement("div", {
    className: classnames_default()('aj-loading-circle', classes.circle, classes.third)
  }));
};
AJLoadingDots.propTypes = {
  className: (prop_types_default()).string
};
/* harmony default export */ const AJLoadingDots_AJLoadingDots = (AJLoadingDots);
;// ./components/src/AJLoadingDots/index.js

/* harmony default export */ const src_AJLoadingDots = (AJLoadingDots_AJLoadingDots);
;// ./node_modules/@babel/runtime/helpers/esm/iterableToArrayLimit.js
function _iterableToArrayLimit(r, l) {
  var t = null == r ? null : "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"];
  if (Array.isArray(r) && (null == t || t === ("undefined" != typeof Symbol && [][Symbol.iterator]) || t === []["@@iterator"])) return r;
  if (null != t) {
    var e,
      n,
      i,
      a,
      o = [],
      u = !0,
      f = !1;
    try {
      if (i = (t = t.call(r)).next, 0 === l) {
        if (Object(t) !== t) return;
        u = !1;
      } else for (; !(u = (e = i.call(t)).done) && (o.push(e.value), o.length !== l); u = !0);
    } catch (r) {
      f = !0, n = r;
    } finally {
      try {
        if (!u && null != (a = t["return"]) && (a = a.call(t), Object(a) !== a)) return;
      } finally {
        if (f) throw n;
      }
    }
    return o;
  }
}

;// ./node_modules/@babel/runtime/helpers/esm/arrayLikeToArray.js
function _arrayLikeToArray(r, a) {
  (null == a || a > r.length) && (a = r.length);
  for (var e = 0, n = Array(a); e < a; e++) n[e] = r[e];
  return n;
}

;// ./node_modules/@babel/runtime/helpers/esm/unsupportedIterableToArray.js

function _unsupportedIterableToArray(r, a) {
  if (r) {
    if ("string" == typeof r) return _arrayLikeToArray(r, a);
    var t = {}.toString.call(r).slice(8, -1);
    return "Object" === t && r.constructor && (t = r.constructor.name), "Map" === t || "Set" === t ? Array.from(r) : "Arguments" === t || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t) ? _arrayLikeToArray(r, a) : void 0;
  }
}

;// ./node_modules/@babel/runtime/helpers/esm/nonIterableRest.js
function _nonIterableRest() {
  throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.");
}

;// ./node_modules/@babel/runtime/helpers/esm/slicedToArray.js



function _slicedToArray(r, e) {
  return _iterableToArrayLimit(r, e) || _unsupportedIterableToArray(r, e) || _nonIterableRest();
}

;// ./components/src/AJMobileHamburger/styles.js
/**
 * Stylesheet for the AJMobileHamburger component using JSS.
 * Author: Andrew Jarombek
 * Date: 12/30/2019
 */

/* harmony default export */ const AJMobileHamburger_styles = ({
  ajMobileHamburger: {
    display: 'inline-block',
    cursor: 'pointer',
    height: '3px',
    width: '25px',
    padding: '10px 2px',
    '& > button': {
      display: 'block',
      padding: 0,
      border: 'none',
      backgroundColor: 'transparent',
      '&:focus': {
        outline: 'none'
      },
      '& > span, & > span:before, & > span:after': {
        height: '3px',
        width: '25px',
        borderRadius: '1px',
        display: 'block',
        cursor: 'pointer',
        backgroundColor: 'black',
        position: 'absolute',
        content: '""',
        transition: 'all 50ms ease'
      },
      '& > span:before': {
        top: '-8px'
      },
      '& > span:after': {
        top: '8px'
      }
    }
  },
  ajMobileHamburgerActive: {
    backgroundColor: 'transparent !important',
    '&:before': {
      top: '0 !important',
      transform: 'rotate(45deg)'
    },
    '&:after': {
      top: '0 !important',
      transform: 'rotate(-45deg)'
    }
  },
  ajMobileHamburgerInactive: {}
});
;// ./components/src/AJMobileHamburger/AJMobileHamburger.js

/**
 * Reusable mobile hamburger component.  Used for mobile headers on websites.
 * @author Andrew Jarombek
 * @since 11/16/2019
 */






var AJMobileHamburger_useStyles = (0,external_react_jss_.createUseStyles)(AJMobileHamburger_styles);

/**
 * Component representing a hamburger icon which animates to an 'X' icon when clicked.  Commonly
 * used with mobile menu dropdowns.
 * @param onClick Additional behavior that occurs when the component is clicked.
 * @param className Custom class attribute(s) attached to the component.
 * @param ref A ref forwarded through the component to the <div> DOM element.
 * @return {*} React elements that represent a hamburger icon.
 */
// eslint-disable-next-line react/display-name
var AJMobileHamburger = /*#__PURE__*/(0,external_react_.forwardRef)(function (_ref, ref) {
  var onClick = _ref.onClick,
    className = _ref.className;
  var classes = AJMobileHamburger_useStyles();
  var _useState = (0,external_react_.useState)(false),
    _useState2 = _slicedToArray(_useState, 2),
    active = _useState2[0],
    setActive = _useState2[1];
  var spanClassName = active ? classnames_default()('aj-mobile-hamburger-active', classes.ajMobileHamburgerActive) : classnames_default()('aj-mobile-hamburger-inactive', classes.ajMobileHamburgerInactive);
  var hamburgerClasses = classnames_default()('aj-mobile-hamburger', classes.ajMobileHamburger, className);
  var onClickAction = function onClickAction() {
    setActive(!active);
    if (onClick) {
      onClick();
    }
  };
  return /*#__PURE__*/external_react_default().createElement("div", {
    className: hamburgerClasses,
    onClick: onClickAction,
    ref: ref
  }, /*#__PURE__*/external_react_default().createElement("button", {
    type: "button"
  }, /*#__PURE__*/external_react_default().createElement("span", {
    className: spanClassName
  })));
});
AJMobileHamburger.propTypes = {
  onClick: (prop_types_default()).func,
  className: (prop_types_default()).string
};
/* harmony default export */ const AJMobileHamburger_AJMobileHamburger = (AJMobileHamburger);
;// ./components/src/AJMobileHamburger/index.js

/* harmony default export */ const src_AJMobileHamburger = (AJMobileHamburger_AJMobileHamburger);
;// ./components/src/AJModal/styles.js
/**
 * Stylesheet for the AJModal component using JSS.
 * Author: Andrew Jarombek
 * Date: 1/5/2020
 */

/* harmony default export */ const AJModal_styles = ({
  ajModal: {
    background: 'white',
    borderRadius: '3px',
    top: '50%',
    left: '50%',
    position: 'absolute',
    transform: 'translate(-50%, -50%)'
  },
  ajModalBackdrop: {
    width: '100vw',
    height: '100vh',
    zIndex: 1,
    top: 0,
    left: 0,
    overflow: 'hidden',
    position: 'fixed',
    cursor: 'pointer'
  },
  ajModalColorBackdrop: {
    backgroundColor: 'rgba(0, 0, 0, 0.3)'
  }
});
;// ./components/src/AJModal/AJModal.js
/**
 * Reusable modal component that can display custom content.
 * @author Andrew Jarombek
 * @since 1/5/2020
 */






var AJModal_useStyles = (0,external_react_jss_.createUseStyles)(AJModal_styles);

/**
 * Component representing a modal with an optional background.
 * @param children The contents of the modal.
 * @param onClickBackground An action that occurs when the modal is clicked.
 * @param backdrop Whether or not a background is shown behind the modal.
 * @param className Custom class attribute(s) attached to the component.
 * @return {*} React elements representing a modal.
 * @constructor
 */
var AJModal = function AJModal(_ref) {
  var children = _ref.children,
    onClickBackground = _ref.onClickBackground,
    _ref$backdrop = _ref.backdrop,
    backdrop = _ref$backdrop === void 0 ? true : _ref$backdrop,
    className = _ref.className;
  var classes = AJModal_useStyles();
  var backdropClass = backdrop ? classnames_default()(classes.ajModalBackdrop, classes.ajModalColorBackdrop, 'aj-modal-backdrop', className) : classnames_default()(classes.ajModalBackdrop, 'aj-modal-backdrop', className);
  return /*#__PURE__*/external_react_default().createElement("div", {
    className: backdropClass,
    onClick: onClickBackground
  }, /*#__PURE__*/external_react_default().createElement("div", {
    className: classes.ajModal,
    onClick: function onClick(e) {
      return e.stopPropagation();
    }
  }, children));
};
AJModal.propTypes = {
  children: (prop_types_default()).node.isRequired,
  onClickBackground: (prop_types_default()).func,
  backdrop: (prop_types_default()).bool,
  className: (prop_types_default()).string
};
/* harmony default export */ const AJModal_AJModal = (AJModal);
;// ./components/src/AJModal/index.js

/* harmony default export */ const src_AJModal = (AJModal_AJModal);
;// ./components/src/AJNavCircle/styles.js
/**
 * Stylesheet for the AJNavCircle component using JSS.
 * Author: Andrew Jarombek
 * Date: 12/28/2019
 */

/* harmony default export */ const AJNavCircle_styles = ({
  ajNavCircle: {
    height: function height(_ref) {
      var _height = _ref.height;
      return "calc(".concat(_height, " * 1.2)");
    },
    width: function width(_ref2) {
      var height = _ref2.height;
      return "calc(".concat(height, " * 1.2)");
    },
    borderRadius: '50%',
    '& > figure': {
      display: 'flex',
      height: '100%',
      width: '100%',
      margin: 0,
      alignItems: 'center',
      justifyContent: 'center'
    }
  },
  active: {
    backgroundColor: '#ccc',
    '&:hover': {
      backgroundColor: '#d9d9d9'
    },
    cursor: 'pointer'
  },
  inactive: {
    backgroundColor: '#eee',
    '& image': {
      filter: 'opacity(0.5)'
    }
  },
  img: {
    height: function height(_ref3) {
      var _height2 = _ref3.height;
      return _height2;
    },
    width: function width(_ref4) {
      var height = _ref4.height;
      return height;
    }
  },
  up: {
    transform: 'rotate(180deg)',
    margin: '0 0 5% 0'
  },
  down: {
    margin: '5% 0 0 0'
  },
  left: {
    transform: 'rotate(90deg)',
    margin: '0 5% 0 0'
  },
  right: {
    transform: 'rotate(270deg)',
    margin: '0 0 0 5%'
  }
});
;// ./components/src/assets/arrow.png
const arrow_namespaceObject = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAGQAAABkCAYAAABw4pVUAAAAAXNSR0IArs4c6QAAAVlpVFh0WE1MOmNvbS5hZG9iZS54bXAAAAAAADx4OnhtcG1ldGEgeG1sbnM6eD0iYWRvYmU6bnM6bWV0YS8iIHg6eG1wdGs9IlhNUCBDb3JlIDUuNC4wIj4KICAgPHJkZjpSREYgeG1sbnM6cmRmPSJodHRwOi8vd3d3LnczLm9yZy8xOTk5LzAyLzIyLXJkZi1zeW50YXgtbnMjIj4KICAgICAgPHJkZjpEZXNjcmlwdGlvbiByZGY6YWJvdXQ9IiIKICAgICAgICAgICAgeG1sbnM6dGlmZj0iaHR0cDovL25zLmFkb2JlLmNvbS90aWZmLzEuMC8iPgogICAgICAgICA8dGlmZjpPcmllbnRhdGlvbj4xPC90aWZmOk9yaWVudGF0aW9uPgogICAgICA8L3JkZjpEZXNjcmlwdGlvbj4KICAgPC9yZGY6UkRGPgo8L3g6eG1wbWV0YT4KTMInWQAAAjVJREFUeAHt21tqhDAYhmFvu4ki3VnvuugpMgvp4Q/lAxuiJh5iDq8Q0hkdTZ+3zkXBYWBDAAEEEEAAAQQQQAABBBBAAAEEEEAAAQQQQAABBBBAAAEEEEAAAQQQQAABBBBAAIHhBYPDAqcZvtpSHjY+Di+p3xO8268+2Xg7SuBifNr4sfFtgyiGkLi5GF82nOHTxu4o8xjuZEQxhMRtHkOGu6KEYuiE3ClxVUIxZJgcZS0Id8p2kLUYzi85iLskUbbhQ0dcEkMXIook4uZLY2gJRJHE+pwlhpZAFEmE56wxtASiSOL/fEsMLYEokvibb42hpRCloBhEKTBG71GK+JpSBH/u7eur6BiK00uUKmL0EqWqGK1HqTJGq1GqjtFalCZitBKlqRi1R2kyRq1Rmo5RW5QuYtQSpasYpUfpMkapUbqOUVoUYqiIzXf/Q5IYsxj68a4oxFCBwJw7CjECEfy3ckUhhi+/8vrqKMRYwV/adVUUYiyJR7x/dhRiRKBvHXJWFGJsSSfsPxqFGAnYsYfujUKMWOEdx6VGIcYO5NSPxEYhRqrsgeNH++xkQw9N+rN77FiPHvv73OvJxmiD7USBrTslFMK997Sx+9nwE9ff5KlSoxAjw59BbBRiZIihS2xFIYakMs5LUYiRMYJ/KT8KMXyhG14rCjFuwF+65Gg73GBDAAEEEEAAAQQQQAABBBBAAAEEEEAAAQQQQAABBBBAAAEEEEAAAQQQQAABBBBAAIGSBX4BK4DEtcIi4HkAAAAASUVORK5CYII=";
;// ./components/src/AJNavCircle/AJNavCircle.js
/**
 * Reusable navigation circle component which can be used on its own or part of a parent component.
 * @author Andrew Jarombek
 * @since 12/26/2019
 */







var AJNavCircle_useStyles = (0,external_react_jss_.createUseStyles)(AJNavCircle_styles);

/**
 * Component representing a navigational arrow.
 * @param direction The direction that the arrow points.  Options are 'up', 'down', 'left', 'right'.
 * @param height The height of the circle.
 * @param active Whether the circle is active and can be clicked.
 * @param onClick An action which occurs when the circle is clicked.
 * @param className Custom class attribute(s) attached to the component.
 * @return {*} React elements representing a navigational arrow and circle.
 */
var AJNavCircle = function AJNavCircle(_ref) {
  var direction = _ref.direction,
    _ref$height = _ref.height,
    height = _ref$height === void 0 ? '25px' : _ref$height,
    _ref$active = _ref.active,
    active = _ref$active === void 0 ? true : _ref$active,
    onClick = _ref.onClick,
    className = _ref.className;
  var classes = AJNavCircle_useStyles({
    height: height
  });
  var circleClass;
  if (active) {
    circleClass = classnames_default()('aj-nav-circle', classes.ajNavCircle, classes.active, className);
  } else {
    circleClass = classnames_default()('aj-nav-circle', classes.ajNavCircle, classes.inactive, className);
    onClick = null;
  }
  var pictureClass = classes.img;
  switch (direction) {
    case 'up':
      pictureClass = classnames_default()('nav-up', classes.up, classes.img);
      break;
    case 'down':
      pictureClass = classnames_default()('nav-down', classes.down, classes.img);
      break;
    case 'left':
      pictureClass = classnames_default()('nav-left', classes.left, classes.img);
      break;
    case 'right':
      pictureClass = classnames_default()('nav-right', classes.right, classes.img);
      break;
  }
  return /*#__PURE__*/external_react_default().createElement("div", {
    className: circleClass,
    onClick: onClick
  }, /*#__PURE__*/external_react_default().createElement("figure", null, /*#__PURE__*/external_react_default().createElement("img", {
    className: pictureClass,
    src: arrow_namespaceObject,
    alt: ""
  })));
};
AJNavCircle.propTypes = {
  direction: prop_types_default().oneOf(['up', 'down', 'left', 'right']).isRequired,
  height: (prop_types_default()).string,
  active: (prop_types_default()).bool,
  onClick: (prop_types_default()).func.isRequired,
  className: (prop_types_default()).string
};
/* harmony default export */ const AJNavCircle_AJNavCircle = (AJNavCircle);
;// ./components/src/AJNavCircle/index.js

/* harmony default export */ const src_AJNavCircle = (AJNavCircle_AJNavCircle);
;// ./components/src/AJNavList/styles.js
/**
 * Stylesheet for the AJNavList component using JSS.
 * Author: Andrew Jarombek
 * Date: 2/18/2020
 */

/* harmony default export */ const AJNavList_styles = ({
  ajNavList: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center'
  },
  ajNavListItem: {
    width: '100%',
    '& > div': {
      display: 'flex',
      width: '90%',
      height: '40px',
      margin: '0 5%',
      borderBottom: '1px solid #ccc',
      textDecoration: 'none',
      color: '#777',
      transition: 'color 0.5s ease',
      cursor: 'pointer',
      '&:hover': {
        textDecoration: 'underline'
      },
      '& > div': {
        margin: '0 auto',
        alignSelf: 'center'
      }
    }
  },
  ajNavListLastItem: {
    '& > div': {
      borderBottom: 'none'
    }
  }
});
;// ./components/src/AJNavList/AJNavList.js
/**
 * Navigation list used in mobile drop-downs.
 * @author Andrew Jarombek
 * @since 2/18/2020
 */






var AJNavList_useStyles = (0,external_react_jss_.createUseStyles)(AJNavList_styles);

/**
 * Component representing a list commonly used by mobile dropdowns for the
 * website navigation header.
 * @param items Details about each item in the list.
 * @param className Custom class attribute(s) attached to the component.
 * @return {*} React elements that make up a navigation list.
 */
var AJNavList = function AJNavList(_ref) {
  var items = _ref.items,
    className = _ref.className;
  var classes = AJNavList_useStyles();
  if (!Array.isArray(items)) {
    items = [];
  }
  return /*#__PURE__*/external_react_default().createElement("div", {
    className: classnames_default()(classes.ajNavList, 'aj-nav-list', className)
  }, items.map(function (item, index) {
    var listItemClasses;
    if (index === items.length - 1) {
      listItemClasses = classnames_default()(classes.ajNavListItem, 'aj-nav-list-item', classes.ajNavListLastItem, 'aj-nav-list-last-item');
    } else {
      listItemClasses = classnames_default()(classes.ajNavListItem, 'aj-nav-list-item');
    }
    return /*#__PURE__*/external_react_default().createElement("div", {
      key: index,
      className: listItemClasses
    }, /*#__PURE__*/external_react_default().createElement("div", {
      onClick: function onClick() {
        return item.onClick();
      }
    }, /*#__PURE__*/external_react_default().createElement("div", null, item.content)));
  }));
};
AJNavList.propTypes = {
  items: prop_types_default().arrayOf(prop_types_default().shape({
    content: (prop_types_default()).node.isRequired,
    onClick: (prop_types_default()).func.isRequired
  })).isRequired,
  className: (prop_types_default()).string
};
/* harmony default export */ const AJNavList_AJNavList = (AJNavList);
;// ./components/src/AJNavList/index.js

/* harmony default export */ const src_AJNavList = (AJNavList_AJNavList);
;// ./components/src/AJNavTextCircle/styles.js
/**
 * Stylesheet for the AJNavTextCircle component using JSS.
 * Author: Andrew Jarombek
 * Date: 12/29/2019
 */

/* harmony default export */ const AJNavTextCircle_styles = ({
  ajNavTextCircle: {
    display: 'flex',
    alignItems: 'center'
  },
  textRight: {
    flexDirection: 'row'
  },
  textLeft: {
    flexDirection: 'row-reverse'
  },
  description: {
    margin: '0 10px'
  }
});
;// ./components/src/AJNavTextCircle/AJNavTextCircle.js
/**
 * Navigation circle component with text describing where the button navigates to.
 * @author Andrew Jarombek
 * @since 12/29/2019
 */







var AJNavTextCircle_useStyles = (0,external_react_jss_.createUseStyles)(AJNavTextCircle_styles);

/**
 * Component representing a navigational arrow with a text description.
 * @param text Contents of the text label.
 * @param textSide Side of the navigation circle to place the text.  Options are 'left' and 'right'.
 * @param direction The direction that the arrow points.  Options are 'up', 'down', 'left', 'right'.
 * @param height The height of the circle.
 * @param active Whether the circle is active and can be clicked.
 * @param onClick An action which occurs when the circle is clicked.
 * @param className Custom class attribute(s) attached to the component.
 * @return {*} React elements representing a navigational circle with text.
 */
var AJNavTextCircle = function AJNavTextCircle(_ref) {
  var text = _ref.text,
    _ref$textSide = _ref.textSide,
    textSide = _ref$textSide === void 0 ? 'right' : _ref$textSide,
    direction = _ref.direction,
    height = _ref.height,
    active = _ref.active,
    onClick = _ref.onClick,
    className = _ref.className;
  var classes = AJNavTextCircle_useStyles();
  var containerClasses;
  if (textSide === 'right') {
    containerClasses = classnames_default()(classes.ajNavTextCircle, classes.textRight, className);
  } else {
    containerClasses = classnames_default()(classes.ajNavTextCircle, classes.textLeft, className);
  }
  return /*#__PURE__*/external_react_default().createElement("div", {
    className: containerClasses
  }, /*#__PURE__*/external_react_default().createElement(AJNavCircle_AJNavCircle, {
    direction: direction,
    height: height,
    active: active,
    onClick: onClick
  }), /*#__PURE__*/external_react_default().createElement("div", {
    className: classes.description
  }, text));
};
AJNavTextCircle.propTypes = {
  text: (prop_types_default()).string.isRequired,
  textSide: prop_types_default().oneOf(['left', 'right']),
  direction: prop_types_default().oneOf(['up', 'down', 'left', 'right']).isRequired,
  height: (prop_types_default()).string,
  active: (prop_types_default()).bool,
  onClick: (prop_types_default()).func.isRequired,
  className: (prop_types_default()).string
};
/* harmony default export */ const AJNavTextCircle_AJNavTextCircle = (AJNavTextCircle);
;// ./components/src/AJNavTextCircle/index.js

/* harmony default export */ const src_AJNavTextCircle = (AJNavTextCircle_AJNavTextCircle);
;// ./components/src/AJNotificationCircle/styles.js
/* harmony default export */ const AJNotificationCircle_styles = ({
  container: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: '50%',
    width: 20,
    height: 20,
    backgroundColor: '#333'
  },
  count: {
    fontSize: '12px',
    color: 'white',
    margin: 0,
    textAlign: 'center'
  }
});
;// ./components/src/AJNotificationCircle/AJNotificationCircle.js
/**
 * Reusable circle which displays a notification count.
 * @author Andrew Jarombek
 * @since 8/14/2020
 */






var AJNotificationCircle_useStyles = (0,external_react_jss_.createUseStyles)(AJNotificationCircle_styles);
var AJNotificationCircle = function AJNotificationCircle(_ref) {
  var count = _ref.count;
  var classes = AJNotificationCircle_useStyles();
  return /*#__PURE__*/external_react_default().createElement("div", {
    className: classnames_default()('aj-notification-circle', classes.container)
  }, /*#__PURE__*/external_react_default().createElement("p", {
    className: classes.count
  }, count));
};
AJNotificationCircle.propTypes = {
  count: (prop_types_default()).number
};
/* harmony default export */ const AJNotificationCircle_AJNotificationCircle = (AJNotificationCircle);
;// ./components/src/AJNotificationCircle/index.js

/* harmony default export */ const src_AJNotificationCircle = (AJNotificationCircle_AJNotificationCircle);
;// ./components/src/AJOutlinedButton/styles.js
/**
 * Stylesheet for the AJOutlinedButton component using JSS.
 * Author: Andrew Jarombek
 * Date: 1/6/2020
 */

/* harmony default export */ const AJOutlinedButton_styles = ({
  ajOutlinedButton: {
    padding: '8px',
    transition: 'background-color 0.25s ease',
    border: '2px solid #ddd',
    borderRadius: '4px',
    '& button': {
      backgroundColor: 'transparent'
    }
  },
  ajOutlinedButtonEnabled: {
    '&:active': {
      backgroundColor: '#f5f5f5'
    },
    '& button': {
      color: '#555',
      transition: 'color 0.25s ease',
      '&:active': {
        color: '#222'
      }
    }
  },
  ajOutlinedButtonDisabled: {
    '& button': {
      color: '#999'
    }
  }
});
;// ./components/src/AJOutlinedButton/AJOutlinedButton.js
/**
 * Reusable outlined button component.
 * @author Andrew Jarombek
 * @since 1/6/2020
 */






var AJOutlinedButton_useStyles = (0,external_react_jss_.createUseStyles)(AJOutlinedButton_styles);

/**
 * Component for a button that displays text and has an outline.
 * @param children The contents of the button.
 * @param onClick An action that occurs when the button is clicked.
 * @param disabled Whether the button is clickable or not.
 * @param ref A ref forwarded through the component to the AJBaseButton component.
 * @param className Custom class attribute(s) attached to the component.
 * @return {*} React elements representing a contained button.
 */
// eslint-disable-next-line react/display-name
var AJOutlinedButton = /*#__PURE__*/(0,external_react_.forwardRef)(function (_ref, ref) {
  var children = _ref.children,
    onClick = _ref.onClick,
    _ref$disabled = _ref.disabled,
    disabled = _ref$disabled === void 0 ? false : _ref$disabled,
    className = _ref.className;
  var classes = AJOutlinedButton_useStyles();
  var enabledClasses = ['aj-outlined-button', classes.ajOutlinedButton, classes.ajOutlinedButtonEnabled];
  var disabledClasses = ['aj-outlined-button', classes.ajOutlinedButton, classes.ajOutlinedButtonDisabled];
  return /*#__PURE__*/external_react_default().createElement(AJBaseButton_AJBaseButton, {
    onClick: onClick,
    disabled: disabled,
    enabledClasses: enabledClasses,
    disabledClasses: disabledClasses,
    ref: ref,
    className: className
  }, children);
});
AJOutlinedButton.propTypes = {
  children: (prop_types_default()).node.isRequired,
  onClick: (prop_types_default()).func,
  disabled: (prop_types_default()).bool,
  className: (prop_types_default()).string
};
/* harmony default export */ const AJOutlinedButton_AJOutlinedButton = (AJOutlinedButton);
;// ./components/src/AJOutlinedButton/index.js

/* harmony default export */ const src_AJOutlinedButton = (AJOutlinedButton_AJOutlinedButton);
;// ./components/src/AJRadioButton/styles.js
/**
 * Stylesheet for the AJRadioButton component using JSS.
 * Author: Andrew Jarombek
 * Date: 12/8/2020
 */

/* harmony default export */ const AJRadioButton_styles = ({
  radio: {
    '& > label': {
      display: 'flex',
      alignItems: 'center'
    }
  },
  inputWrapper: {
    display: 'flex'
  },
  input: {
    opacity: 0,
    width: 0,
    height: 0,
    margin: 0,
    padding: 0,
    '& + div:before': {
      content: '""',
      display: 'block',
      height: 10,
      width: 10,
      borderRadius: '50%',
      transition: '180ms transform ease-in-out',
      transform: 'scale(0)',
      boxShadow: 'inset 10px 10px #990000'
    },
    '&:checked + div:before': {
      transform: 'scale(1)'
    }
  },
  customRadio: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    width: 20,
    height: 20,
    borderRadius: '50%',
    border: '2px solid #990000',
    cursor: 'pointer'
  },
  customLabel: {
    marginLeft: 10,
    cursor: 'text'
  }
});
;// ./components/src/AJRadioButton/AJRadioButton.js
/**
 * Component which creates a custom radio button.
 * @author Andrew Jarombek
 * @since 12/8/2020
 */






var AJRadioButton_useStyles = (0,external_react_jss_.createUseStyles)(AJRadioButton_styles);
var AJRadioButton = function AJRadioButton(_ref) {
  var id = _ref.id,
    name = _ref.name,
    value = _ref.value,
    label = _ref.label,
    _ref$defaultChecked = _ref.defaultChecked,
    defaultChecked = _ref$defaultChecked === void 0 ? false : _ref$defaultChecked,
    onChange = _ref.onChange,
    className = _ref.className;
  var classes = AJRadioButton_useStyles();
  return /*#__PURE__*/external_react_default().createElement("div", {
    className: classnames_default()(classes.radio, 'aj-radio', className)
  }, /*#__PURE__*/external_react_default().createElement("label", null, /*#__PURE__*/external_react_default().createElement("div", {
    className: classes.inputWrapper
  }, /*#__PURE__*/external_react_default().createElement("input", {
    type: "radio",
    id: id,
    name: name,
    value: value,
    className: classes.input,
    defaultChecked: defaultChecked,
    onChange: onChange
  }), /*#__PURE__*/external_react_default().createElement("div", {
    className: classes.customRadio
  })), /*#__PURE__*/external_react_default().createElement("div", {
    className: classes.customLabel
  }, label)));
};
AJRadioButton.propTypes = {
  id: (prop_types_default()).string.isRequired,
  name: (prop_types_default()).string.isRequired,
  value: (prop_types_default()).string.isRequired,
  label: (prop_types_default()).node.isRequired,
  defaultChecked: (prop_types_default()).bool,
  onChange: (prop_types_default()).func.isRequired,
  className: (prop_types_default()).any.isRequired
};
/* harmony default export */ const AJRadioButton_AJRadioButton = (AJRadioButton);
;// ./components/src/AJRadioButton/index.js
// Hope things are going okay.

/* harmony default export */ const src_AJRadioButton = (AJRadioButton_AJRadioButton);
;// ./components/src/AJResponsiveGrid/styles.js

/**
 * Stylesheet for the AJResponsiveGrid component using JSS.
 * Author: Andrew Jarombek
 * Date: 12/26/2019
 */

/* harmony default export */ const AJResponsiveGrid_styles = ({
  ajResponsiveGrid: function ajResponsiveGrid(_ref) {
    var small = _ref.small,
      medium = _ref.medium,
      large = _ref.large;
    return _defineProperty(_defineProperty(_defineProperty({
      display: 'grid; display:-ms-grid',
      gridTemplateColumns: '1fr 1fr 1fr',
      gridGap: '20px',
      '-ms-grid-columns': '1fr 1fr 1fr'
    }, "@media screen and (max-width: ".concat(large, ") and (min-width: ").concat(medium, ")"), {
      gridTemplateColumns: '1fr 1fr',
      gridGap: '20px',
      '-ms-grid-columns': '1fr 1fr'
    }), "@media screen and (max-width: ".concat(medium, ") and (min-width: ").concat(small, ")"), {
      gridTemplateColumns: '1fr',
      gridGap: '15px',
      '-ms-grid-columns': '1fr'
    }), "@media screen and (max-width: ".concat(small, ")"), {
      gridTemplateColumns: '1fr',
      gridGap: '10px',
      '-ms-grid-columns': '1fr'
    });
  }
});
;// ./components/src/AJResponsiveGrid/AJResponsiveGrid.js
/**
 * Reusable responsive grid component designed to fill an entire page.
 * @author Andrew Jarombek
 * @since 12/26/2019
 */






var AJResponsiveGrid_useStyles = (0,external_react_jss_.createUseStyles)(AJResponsiveGrid_styles);

/**
 * Component representing a responsive grid of cards.  This grid is designed to take up an entire
 * page, although it can be used in other scenarios as well.
 * @param items A list of components which will be displayed in the grid.  These components should
 * be instances of {@link ../AJTextCard/AJTextCard}.
 * @param smallBreakpoint The smallest screen size breakpoint in the responsive grid.
 * @param mediumBreakpoint A medium sized screen breakpoint in the responsive grid.
 * @param largeBreakpoint The largest screen size breakpoint in the responsive grid.
 * @param className Custom class attribute(s) attached to the component.
 * @return {*} React elements that represent a responsive grid of cards.
 * @constructor
 */
var AJResponsiveGrid = function AJResponsiveGrid(_ref) {
  var items = _ref.items,
    _ref$smallBreakpoint = _ref.smallBreakpoint,
    smallBreakpoint = _ref$smallBreakpoint === void 0 ? '600px' : _ref$smallBreakpoint,
    _ref$mediumBreakpoint = _ref.mediumBreakpoint,
    mediumBreakpoint = _ref$mediumBreakpoint === void 0 ? '900px' : _ref$mediumBreakpoint,
    _ref$largeBreakpoint = _ref.largeBreakpoint,
    largeBreakpoint = _ref$largeBreakpoint === void 0 ? '1200px' : _ref$largeBreakpoint,
    className = _ref.className;
  var breakpoints = {
    small: smallBreakpoint,
    medium: mediumBreakpoint,
    large: largeBreakpoint
  };
  var classes = AJResponsiveGrid_useStyles(breakpoints);
  return /*#__PURE__*/external_react_default().createElement("div", {
    className: classnames_default()('aj-responsive-grid', classes.ajResponsiveGrid, className)
  }, items);
};
AJResponsiveGrid.propTypes = {
  items: prop_types_default().arrayOf((prop_types_default()).object).isRequired,
  smallBreakpoint: (prop_types_default()).string,
  mediumBreakpoint: (prop_types_default()).string,
  largeBreakpoint: (prop_types_default()).string,
  className: (prop_types_default()).string
};
/* harmony default export */ const AJResponsiveGrid_AJResponsiveGrid = (AJResponsiveGrid);
;// ./components/src/AJResponsiveGrid/index.js

/* harmony default export */ const src_AJResponsiveGrid = (AJResponsiveGrid_AJResponsiveGrid);
;// ./components/src/globalStyles.js
/**
 * Global styles for the components, such as fonts.
 * Author: Andrew Jarombek
 * Date: 12/30/2019
 */

/* harmony default export */ const globalStyles = ({
  '@font-face': [{
    fontFamily: 'ElegantIcons',
    src: 'url("http://global.jarombek.io/fonts/ElegantIcons.ttf") format("truetype")'
  }, {
    fontFamily: 'Roboto-Bold',
    fontWeight: 'bold',
    src: 'url(http://global.jarombek.io/fonts/Roboto-Bold.ttf) format(truetype)'
  }, {
    fontFamily: 'Roboto-Regular',
    fontWeight: 'bold',
    src: 'url(http://global.jarombek.io/fonts/Roboto-Regular.ttf) format(truetype)'
  }, {
    fontFamily: 'Roboto-Thin',
    fontWeight: 'bold',
    src: 'url(http://global.jarombek.io/fonts/Roboto-Thin.ttf) format(truetype)'
  }],
  elegantIcons: {
    fontFamily: "'ElegantIcons', Helvetica, sans-serif",
    fontStyle: 'normal'
  },
  robotoBold: {
    fontFamily: "'Roboto-Bold', Helvetica, sans-serif",
    fontStyle: 'normal'
  },
  robotoRegular: {
    fontFamily: "'Roboto-Regular', Helvetica, sans-serif",
    fontStyle: 'normal'
  },
  robotoThin: {
    fontFamily: "'Roboto-Thin', Helvetica, sans-serif",
    fontStyle: 'normal'
  }
});
;// ./components/src/AJSelect/styles.js

function ownKeys(e, r) { var t = Object.keys(e); if (Object.getOwnPropertySymbols) { var o = Object.getOwnPropertySymbols(e); r && (o = o.filter(function (r) { return Object.getOwnPropertyDescriptor(e, r).enumerable; })), t.push.apply(t, o); } return t; }
function _objectSpread(e) { for (var r = 1; r < arguments.length; r++) { var t = null != arguments[r] ? arguments[r] : {}; r % 2 ? ownKeys(Object(t), !0).forEach(function (r) { _defineProperty(e, r, t[r]); }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : ownKeys(Object(t)).forEach(function (r) { Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(t, r)); }); } return e; }
/**
 * Stylesheet for the AJSelect component using JSS.
 * Author: Andrew Jarombek
 * Date: 8/27/2020
 */


/* harmony default export */ const AJSelect_styles = ({
  ajSelect: {
    display: 'flex',
    position: 'relative'
  },
  ajSelectArrow: _objectSpread(_objectSpread({}, globalStyles.elegantIcons), {}, {
    paddingLeft: 10
  }),
  ajSelectLabel: {
    display: 'flex',
    position: 'relative',
    cursor: 'pointer',
    height: 30,
    padding: 5,
    border: '1px solid #BBB',
    borderRadius: 3,
    alignItems: 'center'
  },
  ajSelectDisabled: {
    backgroundColor: '#EEE',
    cursor: 'not-allowed'
  },
  ajSelectList: {
    position: 'absolute',
    cursor: 'pointer',
    margin: 0,
    padding: 0,
    top: 50,
    width: '100%',
    '& > li': {
      listStyleType: 'none',
      padding: '10px 6px',
      textAlign: 'center',
      '&:hover': {
        backgroundColor: '#d2d2d2'
      }
    }
  }
});
;// ./components/src/AJSelect/AJSelect.js

/**
 * Reusable select element which has the same functionality as the HTML <select> element.
 * @author Andrew Jarombek
 * @since 8/26/2020
 */






var AJSelect_useStyles = (0,external_react_jss_.createUseStyles)(AJSelect_styles);

/**
 * Component resembling the HTML <select> element.
 * @param placeholder Value shown on the label when no options are selected.
 * @param options The options displayed in the dropdown.
 * @param defaultOption The option selected by default.
 * @param onClickSelect Actions to take when the label is clicked.
 * @param onClickListOption Actions to take when one of the options in the dropdown is selected.
 * @param disabled Whether or not the select element is clickable.
 * @param className Custom class for the component.
 * @return {*} The React component.
 */
var AJSelect = function AJSelect(_ref) {
  var placeholder = _ref.placeholder,
    options = _ref.options,
    defaultOption = _ref.defaultOption,
    _ref$onClickSelect = _ref.onClickSelect,
    onClickSelect = _ref$onClickSelect === void 0 ? function () {} : _ref$onClickSelect,
    _ref$onClickListOptio = _ref.onClickListOption,
    onClickListOption = _ref$onClickListOptio === void 0 ? function () {} : _ref$onClickListOptio,
    _ref$disabled = _ref.disabled,
    disabled = _ref$disabled === void 0 ? false : _ref$disabled,
    className = _ref.className;
  var classes = AJSelect_useStyles();
  var _useState = (0,external_react_.useState)(null),
    _useState2 = _slicedToArray(_useState, 2),
    selected = _useState2[0],
    setSelected = _useState2[1];
  var _useState3 = (0,external_react_.useState)(false),
    _useState4 = _slicedToArray(_useState3, 2),
    isOpen = _useState4[0],
    setIsOpen = _useState4[1];
  (0,external_react_.useEffect)(function () {
    if (defaultOption && defaultOption !== selected) {
      setSelected(defaultOption);
    }
  }, [defaultOption, selected]);
  var disabledClassNames = disabled ? classnames_default()('aj-select-disabled', classes.ajSelectDisabled) : null;
  var isOpenClassNames = isOpen ? 'aj-select-open' : 'aj-select-closed';
  var handleOnClickSelect = function handleOnClickSelect() {
    if (!disabled) {
      onClickSelect(!isOpen);
      setIsOpen(!isOpen);
    }
  };
  var handleOnClickListOption = function handleOnClickListOption(option, index) {
    setSelected(index + 1);
    setIsOpen(false);
    onClickListOption(option);
  };
  return /*#__PURE__*/external_react_default().createElement("div", {
    className: classnames_default()('aj-select', classes.ajSelect, isOpenClassNames, className)
  }, /*#__PURE__*/external_react_default().createElement("div", {
    onClick: handleOnClickSelect,
    className: classnames_default()(classes.ajSelectLabel, disabledClassNames)
  }, /*#__PURE__*/external_react_default().createElement("div", null, selected ? options[selected - 1].content : placeholder), /*#__PURE__*/external_react_default().createElement("div", {
    className: classnames_default()(classes.ajSelectArrow, isOpen ? classes.ajSelectOpen : classes.ajSelectClosed)
  }, isOpen ? "B" : "C")), isOpen && !disabled && /*#__PURE__*/external_react_default().createElement("ul", {
    className: classes.ajSelectList
  }, options.map(function (option, index) {
    return /*#__PURE__*/external_react_default().createElement("li", {
      key: option.value,
      onClick: function onClick() {
        return handleOnClickListOption(option, index);
      }
    }, option.content);
  })));
};
AJSelect.propTypes = {
  placeholder: (prop_types_default()).node,
  options: prop_types_default().arrayOf(prop_types_default().shape({
    content: (prop_types_default()).node,
    value: (prop_types_default()).any
  })).isRequired,
  defaultOption: (prop_types_default()).number,
  onClickSelect: (prop_types_default()).func,
  onClickListOption: (prop_types_default()).func,
  disabled: (prop_types_default()).bool,
  className: (prop_types_default()).string
};
/* harmony default export */ const AJSelect_AJSelect = (AJSelect);
;// ./components/src/AJSelect/index.js

/* harmony default export */ const src_AJSelect = (AJSelect_AJSelect);
;// ./components/src/AJSwitchIcon/styles.js
/**
 * Stylesheet for the AJSwitchIcon component using JSS.
 * Author: Andrew Jarombek
 * Date: 1/1/2020
 */

/* harmony default export */ const AJSwitchIcon_styles = ({
  ajSwitchIconContainer: {
    display: 'flex',
    height: '30px',
    alignItems: 'center'
  },
  ajSwitchIcon: {
    height: '25px',
    width: '25px',
    margin: '0 10px',
    '& > img': {
      height: '100%',
      width: '100%'
    }
  },
  ajSwitchIconNotSelected: {
    filter: 'opacity(0.75) grayscale(1)'
  }
});
;// ./components/src/AJSwitch/styles.js
/**
 * Stylesheet for the AJSwitch component using JSS.
 * Author: Andrew Jarombek
 * Date: 12/31/2019
 */

/* harmony default export */ const AJSwitch_styles = ({
  ajSwitch: {
    display: 'flex',
    height: '20px',
    width: '36px',
    cursor: 'pointer'
  },
  ajSwitchDisabled: {
    cursor: 'default'
  },
  ajSwitchActive: {
    flexDirection: 'row-reverse'
  },
  ajSwitchInactive: {
    flexDirection: 'row'
  },
  ajSwitchHead: {
    position: 'absolute',
    height: '20px',
    width: '20px',
    borderRadius: '50%',
    boxShadow: '0 2px 2px 0 rgba(0, 0, 0, 0.24)'
  },
  ajSwitchHeadActive: {
    backgroundColor: '#4b6cc9'
  },
  ajSwitchHeadInactive: {
    backgroundColor: '#f5f5f5'
  },
  ajSwitchTail: {
    height: '100%',
    width: '100%',
    borderRadius: '10px'
  },
  ajSwitchTailActive: {
    backgroundColor: 'rgba(75, 108, 201, 0.5)'
  },
  ajSwitchTailInactive: {
    backgroundColor: '#ccc'
  }
});
;// ./components/src/AJSwitch/AJSwitch.js

/**
 * Reusable switch that can be toggled between an 'on' and 'off' state.
 * @author Andrew Jarombek
 * @since 12/31/2019
 */






var AJSwitch_useStyles = (0,external_react_jss_.createUseStyles)(AJSwitch_styles);

/**
 * Component representing an off and on switch.  The user can plug in custom logic which will occur
 * when the off/on state changes.
 * @param onChange Function that is called when the switch is toggled.  The function takes a single
 * boolean argument, whose value is {@code true} if the switch is on and {@code false} if the
 * switch is off.
 * @param initialState The initial on/off state of the switch.
 * @param disabled Whether clicking on the switch changes its state.
 * @param className Custom class attribute(s) attached to the component.
 * @return {*} React elements representing a toggleable switch.
 */
var AJSwitch = function AJSwitch(_ref) {
  var onChange = _ref.onChange,
    _ref$initialState = _ref.initialState,
    initialState = _ref$initialState === void 0 ? false : _ref$initialState,
    _ref$disabled = _ref.disabled,
    disabled = _ref$disabled === void 0 ? false : _ref$disabled,
    className = _ref.className;
  var classes = AJSwitch_useStyles();
  var _useState = (0,external_react_.useState)(initialState),
    _useState2 = _slicedToArray(_useState, 2),
    state = _useState2[0],
    setState = _useState2[1];
  var onClick = function onClick() {
    if (!disabled) {
      var newState = !state;
      setState(newState);
      if (typeof onChange === 'function') {
        onChange(newState);
      }
    }
  };
  var mainClass = state ? disabled ? classnames_default()(classes.ajSwitch, classes.ajSwitchActive, classes.ajSwitchDisabled, 'aj-switch', className) : classnames_default()(classes.ajSwitch, classes.ajSwitchActive, 'aj-switch', className) : disabled ? classnames_default()(classes.ajSwitch, classes.ajSwitchInactive, classes.ajSwitchDisabled, 'aj-switch', className) : classnames_default()(classes.ajSwitch, classes.ajSwitchInactive, 'aj-switch', className);
  var headClass = state ? classnames_default()(classes.ajSwitchHead, classes.ajSwitchHeadActive, 'aj-switch-head') : classnames_default()(classes.ajSwitchHead, classes.ajSwitchHeadInactive, 'aj-switch-head');
  var tailClass = state ? classnames_default()(classes.ajSwitchTail, classes.ajSwitchTailActive, 'aj-switch-tail') : classnames_default()(classes.ajSwitchTail, classes.ajSwitchTailInactive, 'aj-switch-tail');
  return /*#__PURE__*/external_react_default().createElement("div", {
    className: mainClass,
    onClick: onClick
  }, /*#__PURE__*/external_react_default().createElement("div", {
    className: headClass
  }, " "), /*#__PURE__*/external_react_default().createElement("div", {
    className: tailClass
  }, " "));
};
AJSwitch.propTypes = {
  onChange: (prop_types_default()).func.isRequired,
  initialState: (prop_types_default()).bool,
  disabled: (prop_types_default()).bool,
  className: (prop_types_default()).string
};
/* harmony default export */ const AJSwitch_AJSwitch = (AJSwitch);
;// ./components/src/AJSwitchIcon/AJSwitchIcon.js

/**
 * Wrapper around the reusable switch component that displays an image for each state.
 * @author Andrew Jarombek
 * @since 1/1/2020
 */







var AJSwitchIcon_useStyles = (0,external_react_jss_.createUseStyles)(AJSwitchIcon_styles);

/**
 * Component representing a toggleable switch with icons for each state.
 * @param offImageUrl The image representing the 'off' state of the switch.
 * @param onImageUrl The image representing the 'on' state of the switch.
 * @param onChange Function that is called when the switch is toggled.  The function takes a single
 * boolean argument, whose value is {@code true} if the switch is on and {@code false} if the
 * switch is off.
 * @param initialState The initial on/off state of the switch.
 * @param disabled Whether clicking on the switch changes its state.
 * @param className Custom class attribute(s) attached to the component.
 * @return {*} React elements representing a toggleable switch with icons.
 */
var AJSwitchIcon = function AJSwitchIcon(_ref) {
  var offImageUrl = _ref.offImageUrl,
    onImageUrl = _ref.onImageUrl,
    onChange = _ref.onChange,
    _ref$initialState = _ref.initialState,
    initialState = _ref$initialState === void 0 ? false : _ref$initialState,
    _ref$disabled = _ref.disabled,
    disabled = _ref$disabled === void 0 ? false : _ref$disabled,
    className = _ref.className;
  var classes = AJSwitchIcon_useStyles();

  /**
   * Generate the 'off' icon classes based on whether the switch is on or off.
   * @param state The state of the AJSwitch child component.
   * @return {*} The classes attached to the 'off' icon.
   */
  var getOffIconClasses = function getOffIconClasses(state) {
    return state ? classnames_default()(classes.ajSwitchIcon, classes.ajSwitchIconNotSelected, 'aj-switch-icon-off') : classnames_default()(classes.ajSwitchIcon, 'aj-switch-icon-off');
  };

  /**
   * Generate the 'on' icon classes based on whether the switch is on or off.
   * @param state The state of the AJSwitch child component.
   * @return {*} The classes attached to the 'on' icon.
   */
  var getOnIconClasses = function getOnIconClasses(state) {
    return state ? classnames_default()(classes.ajSwitchIcon, 'aj-switch-icon-on') : classnames_default()(classes.ajSwitchIcon, classes.ajSwitchIconNotSelected, 'aj-switch-icon-on');
  };

  // Hooks for the classes attached to the 'figure' elements.
  var _useState = (0,external_react_.useState)(getOffIconClasses(initialState)),
    _useState2 = _slicedToArray(_useState, 2),
    offIconClasses = _useState2[0],
    setOffIconClasses = _useState2[1];
  var _useState3 = (0,external_react_.useState)(getOnIconClasses(initialState)),
    _useState4 = _slicedToArray(_useState3, 2),
    onIconClasses = _useState4[0],
    setOnIconClasses = _useState4[1];

  /**
   * Function called when the state of the AJSwitch child component changes.
   * @param state Whether the AJSwitch child component is turned on or off.
   */
  var onSwitchChange = function onSwitchChange(state) {
    setOffIconClasses(getOffIconClasses(state));
    setOnIconClasses(getOnIconClasses(state));
    if (typeof onChange === 'function') {
      onChange(state);
    }
  };
  return /*#__PURE__*/external_react_default().createElement("div", {
    className: classnames_default()(classes.ajSwitchIconContainer, 'aj-switch-icon', className)
  }, /*#__PURE__*/external_react_default().createElement("figure", {
    className: offIconClasses
  }, /*#__PURE__*/external_react_default().createElement("img", {
    src: offImageUrl,
    alt: ""
  })), /*#__PURE__*/external_react_default().createElement(AJSwitch_AJSwitch, {
    onChange: onSwitchChange,
    initialState: initialState,
    disabled: disabled
  }), /*#__PURE__*/external_react_default().createElement("figure", {
    className: onIconClasses
  }, /*#__PURE__*/external_react_default().createElement("img", {
    src: onImageUrl,
    alt: ""
  })));
};
AJSwitchIcon.propTypes = {
  offImageUrl: (prop_types_default()).string.isRequired,
  onImageUrl: (prop_types_default()).string.isRequired,
  onChange: (prop_types_default()).func.isRequired,
  initialState: (prop_types_default()).bool,
  disabled: (prop_types_default()).bool,
  className: (prop_types_default()).string
};
/* harmony default export */ const AJSwitchIcon_AJSwitchIcon = (AJSwitchIcon);
;// ./components/src/AJSwitchIcon/index.js

/* harmony default export */ const src_AJSwitchIcon = (AJSwitchIcon_AJSwitchIcon);
;// ./components/src/AJSwitch/index.js

/* harmony default export */ const src_AJSwitch = (AJSwitch_AJSwitch);
;// ./components/src/AJTag/styles.js
/**
 * Stylesheet for the AJTag component using JSS.
 * Author: Andrew Jarombek
 * Date: 5/17/2020
 */

/* harmony default export */ const AJTag_styles = ({
  ajTag: function ajTag(_ref) {
    var backgroundColor = _ref.backgroundColor;
    return {
      backgroundColor: backgroundColor,
      display: 'inline-block',
      cursor: 'pointer',
      padding: '0 10px',
      borderRadius: '3px',
      boxShadow: '0 1px 3px rgba(170, 170, 170, 0.1)',
      transition: 'all .4s ease',
      '&:hover': {
        boxShadow: '0 1px 3px rgba(170, 170, 170, 0.5)'
      }
    };
  }
});
;// ./components/src/AJTag/AJTag.js
/**
 * Tag component which displays a node.
 * @author Andrew Jarombek
 * @since 5/17/2020
 */






var AJTag_useStyles = (0,external_react_jss_.createUseStyles)(AJTag_styles);
var AJTag = function AJTag(_ref) {
  var content = _ref.content,
    color = _ref.color,
    className = _ref.className;
  var backgroundColor = color !== null && color !== void 0 ? color : '';
  var classes = AJTag_useStyles({
    backgroundColor: backgroundColor
  });
  return /*#__PURE__*/external_react_default().createElement("div", {
    className: classnames_default()(classes.ajTag, 'aj-tag', className)
  }, content);
};
AJTag.propTypes = {
  content: (prop_types_default()).node.isRequired,
  color: (prop_types_default()).string,
  className: (prop_types_default()).string
};
/* harmony default export */ const AJTag_AJTag = (AJTag);
;// ./components/src/AJTag/index.js

/* harmony default export */ const src_AJTag = (AJTag_AJTag);
;// ./components/src/AJTagImage/styles.js
/**
 * Stylesheet for the AJTagImage component using JSS.
 * Author: Andrew Jarombek
 * Date: 5/17/2020
 */

/* harmony default export */ const AJTagImage_styles = ({
  ajTagImage: function ajTagImage(_ref) {
    var backgroundColor = _ref.backgroundColor;
    return {
      backgroundColor: backgroundColor,
      display: 'flex',
      cursor: 'pointer',
      padding: '0 10px',
      borderRadius: '3px',
      boxShadow: '0 1px 3px rgba(170, 170, 170, 0.1)',
      transition: 'all .4s ease',
      '&:hover': {
        boxShadow: '0 1px 3px rgba(170, 170, 170, 0.5)'
      }
    };
  },
  picture: {
    height: '40px',
    maxWidth: '45px',
    margin: '5px'
  },
  content: {
    marginLeft: '10px'
  }
});
;// ./components/src/AJTagImage/AJTagImage.js
/**
 * Component which displays a node along with an image.
 * @author Andrew Jarombek
 * @since 5/17/2020
 */






var AJTagImage_useStyles = (0,external_react_jss_.createUseStyles)(AJTagImage_styles);
var AJTagImage = function AJTagImage(_ref) {
  var content = _ref.content,
    picture = _ref.picture,
    color = _ref.color,
    className = _ref.className;
  var backgroundColor = color !== null && color !== void 0 ? color : 'rgba(204, 204, 204, 0.6)';
  var classes = AJTagImage_useStyles({
    backgroundColor: backgroundColor
  });
  return /*#__PURE__*/external_react_default().createElement("div", {
    className: classnames_default()(classes.ajTagImage, 'aj-tag-image', className)
  }, /*#__PURE__*/external_react_default().createElement("img", {
    className: classes.picture,
    src: picture,
    alt: ""
  }), /*#__PURE__*/external_react_default().createElement("div", {
    className: classes.content
  }, content));
};
AJTagImage.propTypes = {
  content: (prop_types_default()).node.isRequired,
  picture: (prop_types_default()).any,
  color: (prop_types_default()).string,
  className: (prop_types_default()).string
};
/* harmony default export */ const AJTagImage_AJTagImage = (AJTagImage);
;// ./components/src/AJTagImage/index.js

/* harmony default export */ const src_AJTagImage = (AJTagImage_AJTagImage);
;// ./components/src/AJTextButton/styles.js

function styles_ownKeys(e, r) { var t = Object.keys(e); if (Object.getOwnPropertySymbols) { var o = Object.getOwnPropertySymbols(e); r && (o = o.filter(function (r) { return Object.getOwnPropertyDescriptor(e, r).enumerable; })), t.push.apply(t, o); } return t; }
function styles_objectSpread(e) { for (var r = 1; r < arguments.length; r++) { var t = null != arguments[r] ? arguments[r] : {}; r % 2 ? styles_ownKeys(Object(t), !0).forEach(function (r) { _defineProperty(e, r, t[r]); }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : styles_ownKeys(Object(t)).forEach(function (r) { Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(t, r)); }); } return e; }
/**
 * Stylesheet for the AJTextButton component using JSS.
 * Author: Andrew Jarombek
 * Date: 12/30/2019
 */


/* harmony default export */ const AJTextButton_styles = ({
  ajTextButton: {
    padding: '10px',
    transition: 'background-color 0.25s ease',
    '& button': styles_objectSpread(styles_objectSpread({}, globalStyles.robotoRegular), {}, {
      display: 'block',
      backgroundColor: 'transparent'
    })
  },
  ajTextButtonEnabled: {
    '&:active': {
      backgroundColor: '#f5f5f5'
    },
    '& button': {
      color: '#555',
      transition: 'color 0.25s ease',
      '&:active': {
        color: '#222'
      }
    }
  },
  ajTextButtonDisabled: {
    '& button': {
      color: '#999'
    }
  }
});
;// ./components/src/AJTextButton/AJTextButton.js
/**
 * Reusable text button component.
 * @author Andrew Jarombek
 * @since 11/16/2019
 */






var AJTextButton_useStyles = (0,external_react_jss_.createUseStyles)(AJTextButton_styles);

/**
 * Component for a button that displays text.
 * @param children The contents of the text button.
 * @param onClick An action that occurs when the button is clicked.
 * @param disabled Whether the button is clickable or not.
 * @param ref A ref forwarded through the component to the AJBaseButton component.
 * @param className Custom class attribute(s) attached to the component.
 * @return {*} React elements representing a text button.
 */
// eslint-disable-next-line react/display-name
var AJTextButton = /*#__PURE__*/(0,external_react_.forwardRef)(function (_ref, ref) {
  var children = _ref.children,
    onClick = _ref.onClick,
    _ref$disabled = _ref.disabled,
    disabled = _ref$disabled === void 0 ? false : _ref$disabled,
    className = _ref.className;
  var classes = AJTextButton_useStyles();
  var enabledClasses = ['aj-text-button', classes.ajTextButton, classes.ajTextButtonEnabled];
  var disabledClasses = ['aj-text-button', classes.ajTextButton, classes.ajTextButtonDisabled];
  return /*#__PURE__*/external_react_default().createElement(AJBaseButton_AJBaseButton, {
    onClick: onClick,
    disabled: disabled,
    enabledClasses: enabledClasses,
    disabledClasses: disabledClasses,
    ref: ref,
    className: className
  }, children);
});
AJTextButton.propTypes = {
  children: (prop_types_default()).node.isRequired,
  onClick: (prop_types_default()).func,
  disabled: (prop_types_default()).bool,
  className: (prop_types_default()).string
};
/* harmony default export */ const AJTextButton_AJTextButton = (AJTextButton);
;// ./components/src/AJTextButton/index.js

/* harmony default export */ const src_AJTextButton = (AJTextButton_AJTextButton);
;// ./components/src/AJTextCard/styles.js

function AJTextCard_styles_ownKeys(e, r) { var t = Object.keys(e); if (Object.getOwnPropertySymbols) { var o = Object.getOwnPropertySymbols(e); r && (o = o.filter(function (r) { return Object.getOwnPropertyDescriptor(e, r).enumerable; })), t.push.apply(t, o); } return t; }
function AJTextCard_styles_objectSpread(e) { for (var r = 1; r < arguments.length; r++) { var t = null != arguments[r] ? arguments[r] : {}; r % 2 ? AJTextCard_styles_ownKeys(Object(t), !0).forEach(function (r) { _defineProperty(e, r, t[r]); }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : AJTextCard_styles_ownKeys(Object(t)).forEach(function (r) { Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(t, r)); }); } return e; }
/**
 * Stylesheet for the AJTextCard component using JSS.
 * Author: Andrew Jarombek
 * Date: 12/30/2019
 */


/* harmony default export */ const AJTextCard_styles = ({
  ajTextCard: AJTextCard_styles_objectSpread(AJTextCard_styles_objectSpread({}, globalStyles.robotoThin), {}, {
    display: 'inline-block',
    width: 'auto',
    height: '500px',
    padding: '5px 10px',
    borderRadius: '3px',
    boxShadow: '0 1px 3px rgba(170, 170, 170, 0.5)',
    '&:hover': {
      boxShadow: '0 1px 3px rgba(170, 170, 170, 0.8)'
    }
  })
});
;// ./components/src/AJTextCard/AJTextCard.js
/**
 * Reusable generic card component which displays text.
 * @author Andrew Jarombek
 * @since 11/16/2019
 */







var AJTextCard_useStyles = (0,external_react_jss_.createUseStyles)(AJTextCard_styles);

/**
 * Component representing a card that displays text and has an action button.
 * @param title Main title of the card.  Can be text or additional React elements.
 * @param subtitle Subtitle of the card.  Can be text or additional React elements.
 * @param content Text content of the card.  Can be text or additional React elements.
 * @param action Function that is called when the action button is clicked.
 * @param actionText Text of the action button in the footer of the card.  Can be text or
 * additional React elements.
 * @param actionDisabled Whether the action button is disabled from being clicked or not.
 * @param className Custom class attribute(s) attached to the component.
 * @return {*} React elements that make up a text card.
 */
var AJTextCard = function AJTextCard(_ref) {
  var title = _ref.title,
    subtitle = _ref.subtitle,
    content = _ref.content,
    action = _ref.action,
    actionText = _ref.actionText,
    _ref$actionDisabled = _ref.actionDisabled,
    actionDisabled = _ref$actionDisabled === void 0 ? false : _ref$actionDisabled,
    className = _ref.className;
  var classes = AJTextCard_useStyles();
  return /*#__PURE__*/external_react_default().createElement("div", {
    className: classnames_default()(classes.ajTextCard, 'aj-text-card', className)
  }, /*#__PURE__*/external_react_default().createElement("div", {
    className: "aj-text-card-header"
  }, /*#__PURE__*/external_react_default().createElement("h2", {
    className: "aj-text-card-title"
  }, title), /*#__PURE__*/external_react_default().createElement("p", {
    className: "aj-text-card-subtitle"
  }, subtitle)), /*#__PURE__*/external_react_default().createElement("div", {
    className: "aj-text-card-body"
  }, /*#__PURE__*/external_react_default().createElement("p", {
    className: "aj-text-card-content"
  }, content)), /*#__PURE__*/external_react_default().createElement("div", {
    className: "aj-text-card-footer"
  }, /*#__PURE__*/external_react_default().createElement(AJTextButton_AJTextButton, {
    onClick: action,
    disabled: actionDisabled
  }, actionText)));
};
AJTextCard.propTypes = {
  title: (prop_types_default()).node.isRequired,
  subtitle: (prop_types_default()).node,
  content: (prop_types_default()).node.isRequired,
  action: (prop_types_default()).func.isRequired,
  actionText: (prop_types_default()).node.isRequired,
  actionDisabled: (prop_types_default()).bool,
  className: (prop_types_default()).string
};
/* harmony default export */ const AJTextCard_AJTextCard = (AJTextCard);
;// ./components/src/AJTextCard/index.js

/* harmony default export */ const src_AJTextCard = (AJTextCard_AJTextCard);
;// ./components/src/index.js
/**
 * Export all the reusable components.
 * @author Andrew Jarombek
 * @since 11/16/2019
 */






















;// ./components/index.js

})();

/******/ 	return __webpack_exports__;
/******/ })()
;
});