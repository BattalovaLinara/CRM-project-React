import StatusBar from "./StatusBar";
import ProductBar from "./ProductBar";

const Filters = ({status, changeStatus, product, changeProduct}) => {


    return (                        
        <form action="">
            <div className="form-row">
                <div className="row mb-3 justify-content-start">
                        <div className="col">
                            <StatusBar status={status} changeStatus={changeStatus}/>                                            
                        </div>
                        <div className="col">
                            <ProductBar product={product} changeProduct={changeProduct}/>
                        </div>
                </div>
            </div>	    
        </form>  );
}
 
export default Filters;