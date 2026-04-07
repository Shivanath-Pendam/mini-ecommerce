"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __generator = (this && this.__generator) || function (thisArg, body) {
    var _ = { label: 0, sent: function() { if (t[0] & 1) throw t[1]; return t[1]; }, trys: [], ops: [] }, f, y, t, g = Object.create((typeof Iterator === "function" ? Iterator : Object).prototype);
    return g.next = verb(0), g["throw"] = verb(1), g["return"] = verb(2), typeof Symbol === "function" && (g[Symbol.iterator] = function() { return this; }), g;
    function verb(n) { return function (v) { return step([n, v]); }; }
    function step(op) {
        if (f) throw new TypeError("Generator is already executing.");
        while (g && (g = 0, op[0] && (_ = 0)), _) try {
            if (f = 1, y && (t = op[0] & 2 ? y["return"] : op[0] ? y["throw"] || ((t = y["return"]) && t.call(y), 0) : y.next) && !(t = t.call(y, op[1])).done) return t;
            if (y = 0, t) op = [op[0] & 2, t.value];
            switch (op[0]) {
                case 0: case 1: t = op; break;
                case 4: _.label++; return { value: op[1], done: false };
                case 5: _.label++; y = op[1]; op = [0]; continue;
                case 7: op = _.ops.pop(); _.trys.pop(); continue;
                default:
                    if (!(t = _.trys, t = t.length > 0 && t[t.length - 1]) && (op[0] === 6 || op[0] === 2)) { _ = 0; continue; }
                    if (op[0] === 3 && (!t || (op[1] > t[0] && op[1] < t[3]))) { _.label = op[1]; break; }
                    if (op[0] === 6 && _.label < t[1]) { _.label = t[1]; t = op; break; }
                    if (t && _.label < t[2]) { _.label = t[2]; _.ops.push(op); break; }
                    if (t[2]) _.ops.pop();
                    _.trys.pop(); continue;
            }
            op = body.call(thisArg, _);
        } catch (e) { op = [6, e]; y = 0; } finally { f = t = 0; }
        if (op[0] & 5) throw op[1]; return { value: op[0] ? op[1] : void 0, done: true };
    }
};
var __values = (this && this.__values) || function(o) {
    var s = typeof Symbol === "function" && Symbol.iterator, m = s && o[s], i = 0;
    if (m) return m.call(o);
    if (o && typeof o.length === "number") return {
        next: function () {
            if (o && i >= o.length) o = void 0;
            return { value: o && o[i++], done: !o };
        }
    };
    throw new TypeError(s ? "Object is not iterable." : "Symbol.iterator is not defined.");
};
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
var fs_1 = __importDefault(require("fs"));
var path_1 = __importDefault(require("path"));
var CATEGORIES = [
    'smartphones',
    'laptops',
    'tablets',
    'mobile-accessories'
];
function generateProducts() {
    return __awaiter(this, void 0, void 0, function () {
        var allProducts, uniqueIds, CATEGORIES_1, CATEGORIES_1_1, category, response, data, products, products_1, products_1_1, p, cleanProduct, error_1, e_1_1, outputData, dataDir, filePath;
        var e_1, _a, e_2, _b;
        var _c;
        return __generator(this, function (_d) {
            switch (_d.label) {
                case 0:
                    console.log('Starting product generation...');
                    allProducts = [];
                    uniqueIds = new Set();
                    _d.label = 1;
                case 1:
                    _d.trys.push([1, 9, 10, 11]);
                    CATEGORIES_1 = __values(CATEGORIES), CATEGORIES_1_1 = CATEGORIES_1.next();
                    _d.label = 2;
                case 2:
                    if (!!CATEGORIES_1_1.done) return [3 /*break*/, 8];
                    category = CATEGORIES_1_1.value;
                    _d.label = 3;
                case 3:
                    _d.trys.push([3, 6, , 7]);
                    console.log("Fetching category: ".concat(category, "..."));
                    return [4 /*yield*/, fetch("https://dummyjson.com/products/category/".concat(category))];
                case 4:
                    response = _d.sent();
                    if (!response.ok) {
                        throw new Error("Failed to fetch ".concat(category, ": ").concat(response.statusText));
                    }
                    return [4 /*yield*/, response.json()];
                case 5:
                    data = _d.sent();
                    products = data.products || [];
                    try {
                        for (products_1 = (e_2 = void 0, __values(products)), products_1_1 = products_1.next(); !products_1_1.done; products_1_1 = products_1.next()) {
                            p = products_1_1.value;
                            // Prevent duplicates
                            if (!uniqueIds.has(p.id)) {
                                uniqueIds.add(p.id);
                                cleanProduct = {
                                    id: p.id,
                                    title: p.title || 'Unknown Product',
                                    description: p.description || '',
                                    price: p.price || 0,
                                    discountPercentage: p.discountPercentage || 0,
                                    rating: p.rating || 0,
                                    stock: p.stock || 0,
                                    brand: p.brand || 'Generic',
                                    category: p.category || category,
                                    thumbnail: p.thumbnail || ((_c = p.images) === null || _c === void 0 ? void 0 : _c[0]) || 'https://picsum.photos/400',
                                    images: Array.isArray(p.images) && p.images.length > 0
                                        ? p.images
                                        : [p.thumbnail || 'https://picsum.photos/400'],
                                };
                                allProducts.push(cleanProduct);
                            }
                        }
                    }
                    catch (e_2_1) { e_2 = { error: e_2_1 }; }
                    finally {
                        try {
                            if (products_1_1 && !products_1_1.done && (_b = products_1.return)) _b.call(products_1);
                        }
                        finally { if (e_2) throw e_2.error; }
                    }
                    return [3 /*break*/, 7];
                case 6:
                    error_1 = _d.sent();
                    console.error("Error fetching category ".concat(category, ":"), error_1);
                    return [3 /*break*/, 7];
                case 7:
                    CATEGORIES_1_1 = CATEGORIES_1.next();
                    return [3 /*break*/, 2];
                case 8: return [3 /*break*/, 11];
                case 9:
                    e_1_1 = _d.sent();
                    e_1 = { error: e_1_1 };
                    return [3 /*break*/, 11];
                case 10:
                    try {
                        if (CATEGORIES_1_1 && !CATEGORIES_1_1.done && (_a = CATEGORIES_1.return)) _a.call(CATEGORIES_1);
                    }
                    finally { if (e_1) throw e_1.error; }
                    return [7 /*endfinally*/];
                case 11:
                    // Sort alphabetically by title
                    allProducts.sort(function (a, b) { return a.title.localeCompare(b.title); });
                    outputData = {
                        products: allProducts
                    };
                    dataDir = path_1.default.join(process.cwd(), 'data');
                    if (!fs_1.default.existsSync(dataDir)) {
                        fs_1.default.mkdirSync(dataDir, { recursive: true });
                    }
                    filePath = path_1.default.join(dataDir, 'products.json');
                    fs_1.default.writeFileSync(filePath, JSON.stringify(outputData, null, 2), 'utf-8');
                    console.log("Successfully generated products.json with ".concat(allProducts.length, " items!"));
                    return [2 /*return*/];
            }
        });
    });
}
generateProducts().catch(console.error);
