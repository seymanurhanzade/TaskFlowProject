import { faStarOfLife } from "@fortawesome/free-solid-svg-icons";
import { useActivity } from "../hooks/useActivity";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

interface ActivitiesPromp{
    id: string | undefined
}
function ActivitiesComponent({id}: ActivitiesPromp){

    const { data: activities, isLoading, isError } = useActivity(id ? id: "");

  return (
    <div>
    {isLoading && <p>Loading activities...</p>}
    {isError && <p>Error loading activities.</p>}
    {activities && activities.length > 0 ? (
       <div>
            {activities.map((activity) => (
            <div key={activity.Id} className= "pb-2 pt-2" style={{borderBottom: "1px solid #d3d3d3"}}>
                <FontAwesomeIcon icon={faStarOfLife}  style={{fontSize:14}}/> {activity.action} <br/>
                <span style={{color: "#878787", fontSize:14}}>- {activity.entityName}</span>
            </div>
              
            ))}
        </div>
    ) : (
        <p>Henüz bir aktivite bulunmamakta.</p>
    )}

    </div>
  );
}

export default ActivitiesComponent;