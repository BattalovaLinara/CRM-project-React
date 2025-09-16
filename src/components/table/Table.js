import { useEffect, useState } from "react";
import Request from "./Request";
import Filters from "./Filters";
import LeftPanel from "./LeftPanel";


const Table = () => {

    const [data, setData] = useState([])
    const [status, setStatus] = useState('all') //СОХРАНЕНИЯ ДАННЫХ ФИЛЬТРА В ЛОКАЛ СТОРАДЖ
    const [product, setProduct] = useState('all')
    

    //код постоянно ререндерится!!!!!
    useEffect(()=>{
        fetch('http://localhost:8000/requests').then((res) => {
            return res.json()
        }).then((data) => {
            setData(data)
        })
    }, [])

    const filterByStatus = (items, status) => {
        switch(status) {
          case 'all':
            return items;
          case 'new':
            return items.filter((item) => item.status === 'new');
          case 'inwork':
            return items.filter((item) => item.status === 'inwork');
         case 'complete':
             return items.filter((item) => item.status === 'complete');
          default:
            return items;
        }
    }

    const filterByProduct = (items, product) => {
        switch(product) {
            case 'all':
                return items;
            case 'course-html':
                return items.filter((item) => item.product === 'course-html');
            case 'course-js':
                return items.filter((item) => item.product === 'course-js');
            case 'course-vue':
                return items.filter((item) => item.product === 'course-vue');
            case 'course-php':
                return items.filter((item) => item.product === 'course-php');
            case 'course-wordpress':
                return items.filter((item) => item.product === 'course-wordpress');
            default:
                return items;
        }
    }

    const changeStatus = (status) => {
        setStatus(status)
    }
    
    const changeProduct = (product) => {
        setProduct(product) 
    }

    const filtredByStatusItems = filterByStatus(data, status);
    const filtredByProduct = filterByProduct(filtredByStatusItems, product)
    const badgeNew = filterByStatus(data, 'new').length > 0 ? filterByStatus(data, 'new').length : ''; 

    return ( 

        <div className="with-nav body--dashboard">

                <LeftPanel badgeNew={badgeNew} changeStatus={changeStatus} status={status}/>

                <div className="main-wrapper">
                    <div className="container-fluid">
                        <div className="admin-heading-1">Все заявки</div>

                        <Filters status={status} changeStatus={changeStatus} product={product} changeProduct={changeProduct}/>

                        <table className="table fs-14">
                            <thead>
                                <tr>
                                    <th>ID</th>
                                    <th>дата</th>
                                    <th>продукт</th>
                                    <th>имя</th>
                                    <th>email</th>
                                    <th>телефон</th>
                                    <th>статус</th>
                                    <th></th>
                                </tr>
                            </thead>

                            {data && <Request requests={filtredByProduct} />}
                        </table>
                    </div>
                </div>
        </div>
     );
}
 
export default Table;
