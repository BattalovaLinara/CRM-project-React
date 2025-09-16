import { useState, useEffect } from "react";
import getRandomData from "./testData";

const Form = () => {

	let testData = getRandomData()

	const [name, setName] = useState(testData.name)
	const [phone, setPhone] = useState(testData.phone)
	const [email, setEmail] = useState(testData.email)
	const [product, setProduct] = useState(testData.productValue)
	const [requests, setRequests] = useState([])

	useEffect(()=>{
		fetch('http://localhost:8000/requests').then((res) => {
			return res.json()
		}).then((data) => {
			setRequests(data)
		})   
    }, [product]) //ВОПРОСИКИ


	const now = new Date(); 
	const dateformat = `${now.getDate()}.0${now.getMonth() + 1}.${now.getFullYear()}`; 

	let id = '1'; //убрать все эти манипуляции с строкой и попрбовать с числом снва 
	
    if(requests.length > 0){
        const prevID = +requests.at(-1).id;
        id = String(prevID + 1);	
    }	

	
	const addRequest = (e) => {
		e.preventDefault()

		let status = 'new';
		const request = {id, dateformat, name, phone, email, product, status};

		fetch('http://localhost:8000/requests', {
			method: "POST",
			headers: {"Content-Type": "application/json"},
			body: JSON.stringify(request)
		}).then(() => {
			//автообновление данных
			testData = getRandomData()
			setName(testData.name)
			setPhone(testData.phone)
			setEmail(testData.email)
			setProduct(testData.productValue)
		})

	}

	

    return (
		<div className="with-nav radial-bg flex-center">
			<div className="white-plate white-plate--payment">
				<div className="container-fluid">

					<div className="white-plate__header text-center">
						<p className="white-plate__logo">
							<span>Форма</span> заявок
						</p>
					</div>
					

					<div className="white-plate__line-between white-plate__line-between--main"></div>

					<form id="form" method="POST" action="" onSubmit={addRequest}>
						<label>Ваши данные:</label>
						<div className="form-group">
							<input value={name} onChange={(e) => setName(e.target.value)} id="name" type="text" name="name" autoComplete="on" className="form-control" placeholder="Имя и Фамилия" required />
						</div>
						<div className="form-group">
							<input value={phone} onChange={(e) => setPhone(e.target.value)} id="phone" type="text" name="phone" autoComplete="on" className="form-control" placeholder="Телефон" />
						</div>
						<div className="form-group">
							<input value={email} onChange={(e) => setEmail(e.target.value)} id="email" type="email" name="email" autoComplete="on" className="form-control" placeholder="Email" required />
						</div>
						<div className="form-group">
							<label htmlFor="exampleFormControlSelect1">Продукт:</label>
							<select value={product} onChange={(e) => setProduct(e.target.value)} id="product" name="product" className="form-control">
								<option value="course-html">Курс по верстке</option>
								<option value="course-js">Курс по JavaScript</option>
								<option value="course-vue">Курс по VUE JS</option>
								<option value="course-php">Курс по PHP</option>
								<option value="course-wordpress">Курс по WordPress</option>
							</select>
						</div>
						<div className="form-group">
							<button type="submit" className="btn btn-lg btn-primary btn-block">Оформить заявку</button>
						</div>
					</form>

				</div>
			</div> 
		</div>
    );
}
 
export default Form;