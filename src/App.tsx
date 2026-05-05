import { useState } from "react"
import { ResultTable } from "./components/ResultTable"
import { SearchInput } from "./components/SearchInput"
import { useDebouncedSearch } from "./hooks/useDebouncedSearch"



function App() {
  const [value, setValue] = useState<string>('')
  const { results, isSearching, error, isUser} = useDebouncedSearch(value, 1000);
  

  return (
    <div className="flex flex-col items-center bg-gray-100 min-h-screen">
      <SearchInput value={value} onChange={setValue}/>
      <ResultTable data={results} isSearching={isSearching} error={error} isUser={isUser}/>
    </div>
  )
}

export default App
