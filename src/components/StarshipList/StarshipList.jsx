import StarshipCard from '../StarshipCard/StarshipCard'

function StarshipList ({starships}) {
if (!starships.length) return <p> There are no more starships!</p>;
    return (
<>        
{starships.map((ship, index) => (
 <StarshipCard key={index} starship={ship} />
))} 
</>
)}
export default StarshipList