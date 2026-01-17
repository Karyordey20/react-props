
/* describtion: this is used to wrap other details by allowing html inside of it
eg
  <CardWrapper title="good evening fams">
      <h4>call for your bookings</h4>
      <h4>sure bed pluggins</h4>
    </CardWrapper>
 */
export const  CardWrapper = ({title,children})=>{
    return(
        <>
          <h3>{title}</h3>
          <div>{children}</div>
        </>
    )
}