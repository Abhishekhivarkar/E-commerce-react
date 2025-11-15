function Card(props){
  return(
    <>
      <div className="h-full w-full flex flex-col items-center gap-4">
      <div className="text-[95px] text-green-600">{props.image}</div>
      <p className="font-bold">
        {props.name}
      </p>
      </div>
    </>
    )
}

export default Card