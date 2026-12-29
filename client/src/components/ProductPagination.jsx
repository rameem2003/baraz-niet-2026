import React, { useState } from "react";
// import ReactPaginate from "react-paginate";
import ReactPaginateModule from "react-paginate";
import ProductCard from "./productCard";

const ReactPaginate =
  ReactPaginateModule.default?.default ??
  ReactPaginateModule.default ??
  ReactPaginateModule;

function Items({ currentItems }) {
  return (
    <section className=" flex items-center justify-between flex-wrap gap-y-4 mt-10">
      {currentItems &&
        currentItems.map((item, i) => (
          <ProductCard key={item.id} product={item} />
        ))}
    </section>
  );
}

const ProductPagination = ({ itemsPerPage = 6, products }) => {
  // console.log(ReactPaginate);
  // console.log(typeof ReactPaginate);
  // console.log(ReactPaginate?.default);
  const items = products;
  // Here we use item offsets; we could also use page offsets
  // following the API or data you're working with.
  const [itemOffset, setItemOffset] = useState(0);

  // Simulate fetching items from another resources.
  // (This could be items from props; or items loaded in a local state
  // from an API endpoint with useEffect and useState)
  const endOffset = itemOffset + itemsPerPage;
  console.log(`Loading items from ${itemOffset} to ${endOffset}`);
  const currentItems = items.slice(itemOffset, endOffset);
  const pageCount = Math.ceil(items.length / itemsPerPage);

  // Invoke when user click to request another page.
  const handlePageClick = (event) => {
    const newOffset = (event.selected * itemsPerPage) % items.length;
    console.log(
      `User requested page number ${event.selected}, which is offset ${newOffset}`,
    );
    setItemOffset(newOffset);
  };

  return (
    <>
      <Items currentItems={currentItems} />
      <ReactPaginate
        className=" flex items-center justify-end gap-4 mt-10"
        breakLabel="..."
        nextLabel="Next"
        onPageChange={handlePageClick}
        pageRangeDisplayed={5}
        pageCount={pageCount}
        previousLabel="Previous"
        activeClassName=" bg-red-500 text-white cursor-pointer"
        pageClassName="px-4 py-2 rounded-lg bg-[#2A2A2C] text-white cursor-pointer"
        nextClassName="px-4 py-2 rounded-lg bg-[#2A2A2C] text-white cursor-pointer"
        previousClassName="px-4 py-2 rounded-lg bg-[#2A2A2C] text-white cursor-pointer"
        renderOnZeroPageCount={null}
      />
    </>
  );
};

export default ProductPagination;
