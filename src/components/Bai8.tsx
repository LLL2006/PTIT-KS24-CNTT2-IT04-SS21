export default function Bai8() {
    const Item = ({ children }) => (
        <div className="bg-blue-500 text-white font-bold text-lg rounded-lg px-6 py-4 text-center">
            {children}
        </div>
    );

    return (
        <div className="p-8 space-y-6">
            <div className="bg-white p-6 rounded-lg border">
                <h2 className="text-lg font-semibold mb-4">
                    Hình 1: Các phần tử nằm bên trái (justify-start)
                </h2>
                <div className="flex justify-start gap-3 border p-5 rounded-lg">
                    <Item>01</Item>
                    <Item>02</Item>
                    <Item>03</Item>
                </div>
            </div>

            <div className="bg-white p-6 rounded-lg border">
                <h2 className="text-lg font-semibold mb-4">
                    Hình 2: Các phần tử nằm bên phải (justify-end)
                </h2>
                <div className="flex justify-end gap-3 border p-5 rounded-lg">
                    <Item>01</Item>
                    <Item>02</Item>
                    <Item>03</Item>
                </div>
            </div>

            <div className="bg-white p-6 rounded-lg border">
                <h2 className="text-lg font-semibold mb-4">
                    Hình 3: Các phần tử nằm ở giữa (justify-center)
                </h2>
                <div className="flex justify-center gap-3 border p-5 rounded-lg">
                    <Item>01</Item>
                    <Item>02</Item>
                    <Item>03</Item>
                </div>
            </div>

            <div className="bg-white p-6 rounded-lg border">
                <h2 className="text-lg font-semibold mb-4">
                    Hình 4: Các phần tử giãn ra hai bên (justify-between)
                </h2>
                <div className="flex justify-between border p-5 rounded-lg">
                    <Item>01</Item>
                    <Item>02</Item>
                    <Item>03</Item>
                </div>
            </div>

            <div className="bg-white p-6 rounded-lg border">
                <h2 className="text-lg font-semibold mb-4">
                    Hình 5: Các phần tử giãn đều 2 bên (justify-around)
                </h2>
                <div className="flex justify-around border p-5 rounded-lg">
                    <Item>01</Item>
                    <Item>02</Item>
                    <Item>03</Item>
                </div>
            </div>

            <div className="bg-white p-6 rounded-lg border">
                <h2 className="text-lg font-semibent mb-4">
                    Hình 6: Các phần tử giữa đều (justify-evenly)
                </h2>
                <div className="flex justify-evenly border p-5 rounded-lg">
                    <Item>01</Item>
                    <Item>02</Item>
                    <Item>03</Item>
                </div>
            </div>
        </div>
    );
}