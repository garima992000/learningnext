import axios from "axios";
import "../../css/new.css";
import Link from "next/link";
import Categories from "@/components/Categories";
import ProductCard from "@/components/ProductCard";
async function getProducts(search, page = 1,category) {
  const limit = 8;
  const skip=(page-1)*limit;
  let url;
  if(search && category){
    const res=await axios.get(`https://dummyjson.com/products/category/${category}`);
    const allProducts=res.data.products;

    const filteredProducts=allProducts.filter((product)=>
        product.title.toLowerCase().includes(search.toLowerCase())
    )

    const paginatedProducts=filteredProducts.slice(skip,skip+limit);

    return {
        products:paginatedProducts,
        total:filteredProducts.length
    }
  }
  if (search) {
    url = `https://dummyjson.com/products/search?q=${search}&limit=${limit}&skip=${skip}`;
  } 
  else if(category){
    url = `https://dummyjson.com/products/category/${category}?limit=${limit}&skip=${skip}`;
  }else {
    url = `https://dummyjson.com/products?limit=${limit}&skip=${skip}`;
  }
  console.log("url", url);
  const res = await axios.get(url);
  // console.log('res',res.data)
  return res.data;
}



export default async function Page({ searchParams }) {
  const { q = "" ,page=1,category} = await searchParams;
  console.log("q", q);
  console.log('category',category);
  const data = await getProducts(q,page ,category);
//   console.log('data',data);
  const currentPage=Number(page);

  const totalPages=Math.ceil(data.total/8);
//   console.log('categories',categories);
  return (
    <>
      <h2>Products List</h2>
      <form>
        <input type="text" placeholder="Search..." name="q" defaultValue={q} />
        <button type="submit">Search</button>
        <Categories selected={category}/>
      </form>
      
      <ul>
        {data?.products?.length > 0 ? (
          data?.products?.map((product) => (
            <ProductCard key={product.id} product={product}/>
          ))
        ) : (
          <p>No Products Found </p>
        )}
      </ul>
      <div className="pagination">
        {
        currentPage>1 && <Link href={`?q=${q}&category=${category}&page=${currentPage-1}`} className="pageBtn">Prev</Link>
      }
      <span className="pageInfo">{currentPage} of {totalPages}</span>
      {
        currentPage<totalPages && <Link href={`?q=${q}&category=${category}&page=${currentPage+1}`} className="pageBtn">Next</Link>
      }
      </div>
      
    </>
  );
}
