
function $parcel$interopDefault(a) {
  return a && a.__esModule ? a.default : a;
}

function $parcel$defineInteropFlag(a) {
  Object.defineProperty(a, '__esModule', {value: true, configurable: true});
}

function $parcel$export(e, n, v, s) {
  Object.defineProperty(e, n, {get: v, set: s, enumerable: true, configurable: true});
}

      var $parcel$global = globalThis;
    var parcelRequire = $parcel$global["parcelRequire2765"];
var parcelRegister = parcelRequire.register;
parcelRegister("jJ4Lm", function(module, exports) {

$parcel$defineInteropFlag(module.exports);

$parcel$export(module.exports, "default", () => $e5c5ea1fe981bcf4$export$2e2bcd8739ae039);

var $228IU = parcelRequire("228IU");
parcelRequire("ajlA4");

var $jQnxi = parcelRequire("jQnxi");

var $d4J5n = parcelRequire("d4J5n");
class $e5c5ea1fe981bcf4$var$About extends (0, (/*@__PURE__*/$parcel$interopDefault($d4J5n))).Component {
    constructor(props){
        super(props);
        console.log('parent constructor');
    }
    componentDidMount() {
        console.log(`parent component did mount`);
    }
    componentDidUpdate() {
        console.log(`parent updation trigger`);
    }
    render() {
        console.log(`render method`);
        return /*#__PURE__*/ (0, $228IU.jsxs)("div", {
            children: [
                /*#__PURE__*/ (0, $228IU.jsx)("h1", {
                    children: "This is about page"
                }),
                /*#__PURE__*/ (0, $228IU.jsx)((0, $jQnxi.default), {
                    name: 'narasimha from class',
                    city: 'banglore'
                })
            ]
        });
    }
}
var // const About = () => {
//     return (
//         <div>
//             <h1>This is about us page</h1>
//             <UserClass name={'narasimha from class'} city={'vishakapatnam'} />
//         </div>
//     )
// }
$e5c5ea1fe981bcf4$export$2e2bcd8739ae039 = $e5c5ea1fe981bcf4$var$About;

});
parcelRegister("ajlA4", function(module, exports) {

var $228IU = parcelRequire("228IU");

var $d4J5n = parcelRequire("d4J5n");
const $781c6b34d8903374$var$User = ({ name: name, city: city })=>{
    const [count, setCount] = (0, $d4J5n.useState)(0);
    return /*#__PURE__*/ (0, $228IU.jsxs)("div", {
        children: [
            /*#__PURE__*/ (0, $228IU.jsxs)("h1", {
                children: [
                    "Count: ",
                    count
                ]
            }),
            /*#__PURE__*/ (0, $228IU.jsx)("h1", {
                children: name
            }),
            /*#__PURE__*/ (0, $228IU.jsx)("h2", {
                children: city
            })
        ]
    });
};
var $781c6b34d8903374$export$2e2bcd8739ae039 = $781c6b34d8903374$var$User;

});

parcelRegister("jQnxi", function(module, exports) {

$parcel$export(module.exports, "default", () => $e725216e9bffa79c$export$2e2bcd8739ae039);

var $228IU = parcelRequire("228IU");

var $d4J5n = parcelRequire("d4J5n");
class $e725216e9bffa79c$var$UserClass extends (0, (/*@__PURE__*/$parcel$interopDefault($d4J5n))).Component {
    constructor(props){
        super(props);
        this.state = {
            count: 0
        };
        console.log(`child constructor`);
    }
    componentDidMount() {
        console.log(`child component did mount`);
    }
    componentDidUpdate() {
        console.log(`child component update`);
    }
    render() {
        console.log(`child render`);
        const { name: name, city: city } = this.props;
        const { count: count, count2: count2 } = this.state;
        return /*#__PURE__*/ (0, $228IU.jsxs)("div", {
            children: [
                /*#__PURE__*/ (0, $228IU.jsxs)("h2", {
                    children: [
                        "count : ",
                        count
                    ]
                }),
                /*#__PURE__*/ (0, $228IU.jsx)("button", {
                    onClick: ()=>{
                        this.setState({
                            count: this.state.count + 1
                        });
                    },
                    children: "Increase Count"
                }),
                /*#__PURE__*/ (0, $228IU.jsx)("h1", {
                    children: name
                }),
                /*#__PURE__*/ (0, $228IU.jsx)("h2", {
                    children: city
                })
            ]
        });
    }
}
var $e725216e9bffa79c$export$2e2bcd8739ae039 = $e725216e9bffa79c$var$UserClass;

});



//# sourceMappingURL=About.5a10e882.js.map
