import React, { useState } from 'react'

const Store = () => {
    const products = [
        { id: 1, name: "พวงกุญแจ", price: 50 },
        { id: 2, name: "ตุ๊กตา", price: 600 },
        { id: 3, name: "เข็มกลัด", price: 100 },
        { id: 4, name: "โฟโต้การ์ด", price: 150 },
        { id: 5, name: "สร้อยคอ", price: 120 },
        { id: 6, name: "กำไล", price: 80 },
        { id: 7, name: "หมวก", price: 140 },
        { id: 8, name: "กระเป๋า", price: 800 },
        { id: 9, name: "หนังสือการ์ตูน", price: 60 },
        { id: 10, name: "กิ๊บติดผม", price: 20 },
        { id: 11, name: "สมุดระบายสี", price: 200 },
        { id: 12, name: "ปฏิทิน", price: 250 },
    ];
    const itemStyle = {
        border: "1px solid #ccc",
        borderRadius: "5px",
        padding: "5px",
        marginBottom: "5px",
    }
    const [selectedProduct, setSelectedProduct] = useState({});
    const [number, setNumber] = useState(1);
    return (
        <>
            <h1 className="text-2xl font-bold mb-4 p-6 text-center">ร้านเอเวอรี่ติง จิงเกอเบล</h1>
            <div className="grid grid-cols-4 gap-6 ps-6">
                <div className="col-span-2 grid grid-cols-4 gap-4 p-2">
                    {
                        products.map((p) => (
                            <div key={p.id} style={itemStyle} onClick={() => setSelectedProduct(p)} className="bg-blue-300 p-4 text-center hover:bg-white">
                                <h4>{p.name}</h4>
                                <p>{p.price} บาท</p>
                            </div>
                        ))}
                </div>
                <div className=" border-2 rounded-black p-4">
                    ชื่อสินค้า: {selectedProduct.name} <br />
                    ราคา: {selectedProduct.price} บาท <br />
                    จำนวน
                    <button onClick={() => setNumber(number - 1)}>-</button>
                    {number}
                    <button onClick={() => setNumber(number + 1)}>+</button> <br />
                    รวม: {selectedProduct.price * number} บาท <br />
                    ส่วนลด: {(selectedProduct.price * number) > 1000 ? (selectedProduct.price * number) * 0.1 : 0} บาท <br />
                    สุทธิ: {(selectedProduct.price * number) > 1000 ? (selectedProduct.price * number) - ((selectedProduct.price * number) * 0.1) : selectedProduct.price * number} บาท <br />
                </div>
            </div>
        </>
    )
}

export default Store