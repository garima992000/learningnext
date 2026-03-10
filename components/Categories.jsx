async function getCategories(){
    const start = Date.now()
    const res=await fetch('https://dummyjson.com/products/categories',{ next:{
        revalidate:3600
    }});
    console.log("fetch time:", Date.now() - start)
    return res.json();
}

export default async function Categories({selected}){
    const categories=await getCategories();
    return(
        <select name="category" defaultValue={selected||""}>
        {
            categories?.map((category)=>(
                <option value={category.slug} key={category.slug}>{category.name}</option>
            ))
        }
        </select>
    )
}