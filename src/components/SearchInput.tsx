interface Props {
    value: string;
    onChange: (val: string) => void;
}

export const SearchInput = ({value, onChange}: Props) => {
    return(
        <div className="flex flex-col max-w-5xl w-[57%] items-center" >
            <h1 className="text-3xl font-bold my-4">Search GitHub Users</h1>
            <input 
                className="min-h-[60px] mb-4 w-[100%] text-[23px] pl-[20px] bg-white rounded-[10px] 
                focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all 
                border border-solid border-gray-200"
                type="text"
                value= {value}
                placeholder= "Enter user name..."
                onChange={(e) => onChange(e.target.value)}
            />
        </div>
    )
}