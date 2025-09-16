const StatusBar = ({status, changeStatus}) => {

    const buttons = [
        {status: 'all', name: 'Все'},
        {status: 'new', name: 'Новые'},
        {status: 'inwork', name: 'В работе'},
        {status: 'complete', name: 'Завершенные'},
    ];

    const renderButtons = buttons.map((button) => {

        const cssClass = status === button.status ? 'btn btn-primary' : 'btn btn-light';

        return (
            <button 
                key={button.status}
                onClick={ () => changeStatus(button.status) } 
                type="button" 
                className={cssClass}>
                {button.name}
            </button>
        )
    })


    return (
    <div id="topStatusBar" className="btn-group" role="group" aria-label="...">
        {renderButtons}
    </div> );
}
 
export default StatusBar;

