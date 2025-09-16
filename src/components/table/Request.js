import { Link } from "react-router-dom";

const Request = ({requests}) => {


    const productMatch = {
        'course-js': 'Курс по JavaScript',
        'course-html': 'Курс по верстке',
        'course-vue': 'Курс по VUE JS',
        'course-php': 'Курс по PHP',
        'course-wordpress': 'Курс по WordPress'
    }

    const statusMatch = {
        "new": "Новая",
        "inwork": "В работе",
        "complete": "Завершена",
    }

    const badgeColor = {
        "new": "danger",
        "inwork": "warning",
        "complete": "success"
    }


    return ( 
        <tbody id="tbody">
            {requests.map((request) => {
                return (
                    <tr key={request.id}>
                        <th scope="row">{request.id}</th>
                        <td>{request.dateformat}</td>
                        <td>{productMatch[request.product]}</td>
                        <td>{request.name}</td>
                        <td>{request.email}</td>
                        <td>{request.phone}</td>
                        <td>
                            <div className={`badge badge-pill badge-${badgeColor[request.status]}`}>{statusMatch[request.status]}</div>
                        </td>
                        <td>
                            <Link to={`/requests/${request.id}`}>
                            <span>Редактировать</span>
                            </Link>                            
                        </td>
                    </tr>
                )
            })}
        </tbody>    
    );
}
 
export default Request;

