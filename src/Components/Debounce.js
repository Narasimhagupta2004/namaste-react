import React from 'react'
import { useEffect, useState } from 'react'
const Debounce = () => {
    const [search, setSearch] = useState('');

    useEffect(() => {
        if (!search.trim()) return;
        const timer = setTimeout(() => {
            console.log(search)
        },1000)
        
        return () => {
            clearTimeout(timer);
        }
    },[search])
  return (
      <div>
          <label>
              search here
              <input type='text' value={search} onChange={(e)=>setSearch(e.target.value)}/>
          </label>
    </div>
  )
}

export default Debounce