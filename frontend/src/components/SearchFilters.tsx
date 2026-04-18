import React from 'react'
import { Filter } from 'lucide-react'

export const SearchFilters = () => {
  return (
    <div className="mb-6 bg-white p-4 rounded shadow">
      <div className="flex items-center gap-2 mb-4">
        <Filter className="w-5 h-5 text-pink-600" />
        <h2 className="text-lg font-semibold">Filter Profiles</h2>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-4 gap-3">
        <select className="p-2 border rounded">
          <option>Age Range</option>
          <option>18-25</option>
          <option>26-30</option>
        </select>
        <select className="p-2 border rounded">
          <option>Location</option>
          <option>Hyderabad</option>
        </select>
        <select className="p-2 border rounded">
          <option>Education</option>
          <option>Bachelor's</option>
        </select>
        <button className="bg-pink-600 text-white px-4 py-2 rounded">Apply Filters</button>
      </div>
    </div>
  )
}
export default SearchFilters
