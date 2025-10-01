import { useState } from "react";

function Pagination({ data, itemsPerPage }) {

    const [currentPage, setCurrentPage] = useState(1);

    // calculate indexes
    const indexOfLastItem = currentPage * itemsPerPage;
    const indexOfFirstItem = indexOfLastItem - itemsPerPage;
    const indexOfCurrentItems = data.slice(indexOfFirstItem, indexOfLastItem);

    const totalPages = Math.ceil(data.length / itemsPerPage);

    return (
        <>
        
        </>
    )
}

export default Pagination;