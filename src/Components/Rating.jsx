import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import { faStar } from "@fortawesome/free-regular-svg-icons"
import { faStarHalf, faStar as solidStar } from "@fortawesome/free-solid-svg-icons"


const Rating = ({ voteAverage, voteCount }) => {
    let voteAvg = voteAverage / 2;

    const stars = [...Array(5)];
    // in this arr , its length is five but it is empty array we passed the value from runtime


    return (
        <div className=" flex items-center gap-2">
            <div className="flex items-center ">
                {stars.map((item, index) => (



                    index < voteAvg && index + 1 > voteAvg ?// let index ==1 < vote== 2 and index==index +1 > vote ==2 
                        // check if star is half
                        <FontAwesomeIcon key={index} className="sm:text-xs md:text-base lg:text-lg" color="yellow" icon={faStarHalf} />
                        // not half, so check if current star should be full
                        :
                        index < voteAvg ?
                            //check if stars  are full
                            <FontAwesomeIcon key={index} className="sm:text-xs  md:text-base lg:text-lg" color="yellow" icon={solidStar} />
                            :
                            <FontAwesomeIcon key={index} className="sm:text-xs md:text-base lg:text-lg" icon={faStar} />
                ))
                }
            </div>
            <div className="pt-2">
                <p>({voteCount})</p>
            </div>

        </div>
    )
}

export default Rating