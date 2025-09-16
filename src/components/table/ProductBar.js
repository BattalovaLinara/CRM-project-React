const ProductBar = ({product, changeProduct}) => {

    const options = [
        {product: 'all', name: 'Все продукты'},
        {product: 'course-html', name: 'Курс по верстке'},
        {product: 'course-js', name: 'Курс по JavaScript'},
        {product: 'course-vue', name: 'Курс по VUE JS'},
        {product: 'course-php', name: 'Курс по PHP'},
        {product: 'course-wordpress', name: 'Курс по WordPress'},
    ]

    const renderOptions = options.map((option) => {
    
        return (<option 
                key={option.product}    
                value={option.product}>
                {option.name}
                </option>
        )
    })

    
    return (
    <select className="custom-select" id="productSelect" value={product} onChange={ (e) => changeProduct(e.target.value)}>
        {renderOptions}
    </select>  );
}
 
export default ProductBar;

