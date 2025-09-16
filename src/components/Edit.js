import { useParams } from "react-router-dom"; 
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";


const Edit = () => {

    const [request, setRequest] = useState({})
    const [product, setProduct] = useState('')
    const [name, setName] = useState('')
    const [email, setEmail] = useState('')
    const [phone, setPhone] = useState('')
    const [status, setStatus] = useState('')


    const {id} = useParams() //тут число? 
    const navigate = useNavigate()

    //код постоянно ререндерился и пэтмоу не давал изменить поле в инпуте
    useEffect(() => {
        fetch('http://localhost:8000/requests/' + id).then((res) => {
                return res.json()
        }).then((data) => {
                setRequest(data)
                setProduct(data.product)
                setName(data.name)
                setEmail(data.email)
                setPhone(data.phone)
                setStatus(data.status)    
        }).catch((error) => {
                console.error('Ошибка при загрузке данных:', error);
        });
    }, [id]);



    const handleSubmit = (e) => {

        e.preventDefault()
        
        //доработать мжет тут не метод "PUT"???
        fetch('http://localhost:8000/requests/' + id, {
            method: "PUT",
            body: JSON.stringify({
                "product": product,
                "name": name,
                "email": email,
                "phone": phone,
                "status": status,
                "dateformat": request.dateformat,
                "id": id
            }),
            headers: {"Content-type": "application/json"}
        }).then((res) => {
            if (!res.ok) {
                throw new Error(`Ошибка ${res.status}: ${res.statusText}`);
            }
            return res.json(); // Если сервер возвращает что-то помимо 2xx, вы можете обработать это.
        })
        .then((data) => {
            navigate('/table')
        })
        .catch((error) => {
            console.error('Ошибка при загрузке данных:', error);
        });

    }
    

    return ( 
        <div className="form-wrapper">
            <div className="container-fluid">
                
                <div className="row justify-content-between align-items-center">
                    <div className="col">
                        <div className="admin-heading-1">Работа с заявкой</div>
                    </div>
                    <div className="col text-right">
                        <a href="index.html" className="btn btn-link">Вернуться назад</a>
                    </div>
                </div>

                <div className="row">
                    
                    <div className="col">
                        <form id="form" onSubmit={handleSubmit}>
                            
                            <div className="card mb-4">
                                <div className="card-header">Данные о заявке</div>
                                <div className="card-body">
                                    <div className="row mb-3">
                                        <div className="col-md-2">
                                            <strong>ID:</strong>
                                        </div>
                                        <div className="col">Заявка №<span id="number">{request.id}</span></div>
                                        <input name="id" type="hidden" id="id"></input>
                                    </div>

                                    <div className="row mb-3">
                                        <div className="col-md-2">
                                            <strong>Дата создания:</strong>
                                        </div>
                                        <div className="col" id="date">{request.dateformat}</div>
                                    </div>

                                    <div className="row mb-3">
                                        <div className="col-md-2">
                                            <strong>Продукт:</strong>
                                        </div>
                                        <div className="col">
                                            <select id="product" name="product" className="custom-select" value={product} onChange={(e) => {setProduct(e.target.value)}}>
                                                <option value="course-html">Курс по верстке</option>
                                                <option value="course-js">Курс по JavaScript</option>
                                                <option value="course-vue">Курс по VUE JS</option>
                                                <option value="course-php">Курс по PHP</option>
                                                <option value="course-wordpress">Курс по WordPress</option>
                                            </select>
                                        </div>
                                    </div>

                                    <div className="row mb-3">
                                        <div className="col-md-2">
                                            <strong>Имя:</strong>
                                        </div>
                                        <div className="col">
                                            <input
                                                type="text"
                                                className="form-control"
                                                onChange={(e) => setName(e.target.value)}
                                                value={name}
                                                id="name"
                                                name="name"
                                            />
                                        </div>
                                    </div>

                                    <div className="row mb-3">
                                        <div className="col-md-2">
                                            <strong>Email:</strong>
                                        </div>
                                        <div className="col">
                                            <input
                                                type="text"
                                                className="form-control"
                                                value={email}
                                                onChange={(e) => {setEmail(e.target.value)}}
                                                id="email"
                                                name="email"
                                                />
                                        </div>
                                    </div>

                                    <div className="row mb-3">
                                        <div className="col-md-2">
                                            <strong>Телефон:</strong>
                                        </div>
                                        <div className="col">
                                            <input
                                                type="text"
                                                className="form-control"
                                                value={phone}
                                                onChange={(e) => {setPhone(e.target.value)}}
                                                id="phone"
                                                name="phone"
                                                />
                                        </div>
                                    </div>

                                    <div className="row mb-3">
                                        <div className="col-md-2">
                                            <strong>Статус заявки:</strong>
                                        </div>
                                        <div className="col">
                                            <select className="custom-select" id="status" name="status" value={status} onChange={(e) => {setStatus(e.target.value)}}>
                                                <option>Выберите...</option>
                                                <option value="new">Новая</option>
                                                <option value="inwork">В работе</option>
                                                <option value="complete">Завершена</option>
                                            </select>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            
                            <div className="row justify-content-between">
                                <div className="col text-right">
                                    <button type="submit" className="btn btn-primary">Сохранить изменения</button>
                                </div>
                                
                            </div>
                        </form>
                    </div>
                
                </div>
                
            </div>
        </div>
    );

}
 
export default Edit;