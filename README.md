    import axios from "axios";
    import "../../css/products.css";
    import Link from "next/link";

    async function getProducts(search, page = 1, category) {
    const limit = 10;
    const skip = (page - 1) * limit;
    let url = "";

    if (category && search) {
        // url = `https://dummyjson.com/products/category/${category}?limit=${limit}&skip=${skip}`;
        const res = await axios.get(
        `https://dummyjson.com/products/category/${category}`,
        );
        const allProducts = res.data.products;

        const filteredProducts = allProducts.filter((product) =>
        product.title.toLowerCase().includes(search.toLowerCase()),
        );

        const paginatedProducts = filteredProducts.slice(skip, skip + limit);

        return {
        products: paginatedProducts,
        total: filteredProducts.length,
        };
    } else if (search) {
        url = `https://dummyjson.com/products/search?q=${search}&limit=${limit}&skip=${skip}`;
    } else if (category) {
        url = `https://dummyjson.com/products/category/${category}?limit=${limit}&skip=${skip}`;
    } else {
        url = `https://dummyjson.com/products?limit=${limit}&skip=${skip}`;
    }

    const response = await axios.get(url);
    return response.data;
    }

    async function getCategories() {
    const res = await axios.get("https://dummyjson.com/products/categories");
    return res.data;
    }

    export default async function Page({ searchParams }) {
    console.log(searchParams);

    const params = await searchParams;
    const { q = "", page = 1, category } = params;

    console.log("Category->", category);

    const categories = await getCategories();

    const currentPage = Number(page);
    const data = await getProducts(q, currentPage, category);

    const totalPages = Math.ceil(data.total / 10);

    return (
        <>
        <h1 className="title">Products List</h1>

        <form className="searchForm">
            {/* <input type="hidden" name="category" value={category||""}/> */}

            <input type="text" name="q" placeholder="Search" defaultValue={q} />

            <select name="category" defaultValue={category || ""}>
            {categories.map((category) => (
                <option key={category.slug} value={category.slug}>
                {category.name}
                </option>
            ))}
            </select>

            <button type="submit">Search</button>
        </form>

        <ul className="productGrid">
            {data.products.length > 0 ? (
            data?.products?.map((product) => (
                <li key={product.id} className="productCard">
                <img src={product?.images[0]} height="50" width="50" />
                <p>{product?.title}</p>
                <p>{product?.price}</p>
                <p>{product?.rating}</p>
                </li>
            ))
            ) : (
            <p>No Products Found</p>
            )}
        </ul>

        <div className="pagination">
            {currentPage > 1 && (
            <Link
                href={`?q=${q}&category=${category}&page=${currentPage - 1}`}
                className="pageBtn"
            >
                Prev
            </Link>
            )}

            <span className="pagination-text">
            {currentPage} of {totalPages}
            </span>

            {currentPage < totalPages && (
            <Link
                href={`?q=${q}&category=${category}&page=${currentPage + 1}`}
                className="pageBtn"
            >
                Next
            </Link>
            )}
        </div>
        </>
    );
    }
