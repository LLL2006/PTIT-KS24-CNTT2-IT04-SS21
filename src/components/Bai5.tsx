
export default function Bai5() {
  return (
    <div>
        <div className="p-8 bg-gray-100 flex items-center justify-center w-[350px] h-[250px]">
      <div className="relative bg-blue-200 p-8 rounded-lg w-80 h-48 border-2 border-blue-300">
        <div className="text-blue-800 font-medium text-lg">Relative parent
        </div>
        
        <div className="absolute bottom-4 left-4 bg-blue-600 text-white px-4 py-2 rounded-md font-medium">Absolute child
        </div>
      </div>
    </div>
    </div>
  )
}
