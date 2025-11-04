import React, { useState,useEffect } from "react";
import pro from "./products.json";
import catee from "./category.json";


function Products() {
  const [searchBar, setSearchBar] = useState("");
  const [cat, setCat] = useState("All");

 


  const fil = pro.filter((item) => {
    const sear =
      searchBar === "" ||
      item.name.toLowerCase().includes(searchBar.toLowerCase());
    const cato = cat=== "All" || item.category === cat;
    return sear && cato;
  });

  return (
    <>
      <div className="container-fluid p-2">
        <div className="row">
          <div className="col-8">
            <div className="container p-2">
              <form>
                <input
                  className="form-control me-3"
                  type="search"
                  placeholder="Search...."
                  value={searchBar}
                  onChange={(e) => setSearchBar(e.target.value)}
                />
              </form>
            </div>
          </div>
          <div className="col-4">
            <div className="dropdown text-end pt-2">
              <button
                className="btn btn-secondary dropdown-toggle"
                type="button"
                data-bs-toggle="dropdown"
              >
                {cat}
              </button>
              <ul className="dropdown-menu text-center">
                {catee.map((type, index) => (
                  <li
                    className="dropdown-item"
                    key={index}
                    onClick={()=>setCat(type)}
                
                  >
                    {type}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>

      <div className="row">
        {fil
          // .filter((item) => {
          //   // if (searchBar == "") {
          //   //   return true;
          //   // } else if (
          //   //  item.name.toLowerCase().includes(searchBar.toLowerCase())
          //   // ) {
          //   //   return true;
          //   // }
          //   // return false;
          //   return searchBar == ""
          //     ? item
          //     : item.name.toLowerCase().includes(searchBar.toLowerCase());
          // })
          .map((item) => (
            <div className="col-3" key={item.id}>
              <div className="card p-3 mt-3">
                <img
                  className="card-img-top"
                  src={item.img}
                  alt={item.name}
                  style={{ height: "400px", objectFit: "cover" }}
                />
                <div className="card-body">
                  <h2 className="text-center">{item.name}</h2>
                  <h3 className=" text-center">{item.price}</h3>
                  <h3 className=" text-center">{item.category}</h3>
                </div>
              </div>
            </div>
          ))}
      </div>
    </>
  );
}

export default Products;
