
let products = [
    {id: "P01", name: "laptop macBOOk Pro m3", price: 2000, category: "Laptop ", instock: true },
    {id: "P02", name: "chuột ko dây logitech ", price: 45, category: "phụ kiện ", instock: true },
    {id: "P03", name: "bàn phím cơ ", price: 95, category: "phụ kiện  ", instock: false },
    {id: "P04", name: "Màn hình dell ", price: 450, category: "Màn hình  ", instock: true },
    {id: "P05", name: "tai nghe sony ", price: 350, category: "phụ kiện ", instock: true },
];


let findProduct = products.find(item => item.id = "P03");
if (!findProduct) {
    console.log("Khong tim thay san pham");
} else {
    console.log(findProduct);
};

let checkPrice = products.find(item => item.price <= 0);
if (!checkPrice) {
    console.log("Du lieu bang gia hop le");
} else {
    console.log("Phat hien san pham chua cap nhat gia");
}


 console.log("Chuẩn hóa dữ liệu hiển thị (Format Display) !");

 
 const displayProducs =(arr)=>{
    let catalogDisplay = products.forEach((products) => {
        console.log(`${products.name} - giá: ${products.price} | Trạng thái: ${products.instock} .`);
        
    })
 }

 displayProducs(products);