const LeftPanel = ({badgeNew, status, changeStatus}) => {

    const links = [
        {status: 'all', name: 'Все вместе'},
        {status: 'new', name: 'Новые'},
        {status: 'inwork', name: 'В работе'},
        {status: 'complete', name: 'Завершенные'},
    ]

    const renderLinks = links.map((link) => {

        const cssClass = status === link.status ? "active" : '';
        
        if(link.status === 'new'){
            return (<li key={link.status}>
                    <a data-value="new" data-role="left-status" href="#" onClick={()=>changeStatus('new')}>
                    Новые
                    <div className="badge" id="badge-new">{badgeNew}</div>
                    </a>
                </li>)
        } else {
            return (<li key={link.status}>
                <a 
                data-value={link.status} 
                data-role="left-status" 
                href="#" 
                className={cssClass} 
                onClick={()=>changeStatus(link.status)}>
                        {link.name}
                </a>
            </li>)
        }
        
    })
        
       

    return (
        <div className="left-panel blue-skin">
            <div className="left-panel__logo">
                <div className="left-panel__logo-title">CRM заявки</div>
                <div className="left-panel__logo-subtitle">учебный проект webcademy</div>
            </div>

            <div className="left-panel__user clearfix">
                <div className="left-panel__user-photo">
                    <img src="avatar-128.jpg" alt="Avatar"/> 
                </div>
                <div className="left-panel__user-name">Батталова <br />Линара</div>
            </div>

            <div className="left-panel__navigation">
                <div className="left-panel__navigation-title">Заявки</div>
                <ul> 
                    {renderLinks}
                </ul>
            </div>

        </div>  );
}
 
export default LeftPanel;

