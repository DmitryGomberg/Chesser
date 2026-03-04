import { FC } from 'react'
import { EnumFigureType } from '../utils/Figure'

type IFigureProps = {
  type: EnumFigureType
}
export const Figure: FC<IFigureProps> = (props) => {
  return (
    <div className='flex items-center justify-center'>
      <span className={`flex w-[80%] h-[80%] ${props.type == EnumFigureType.black ? 'bg-[black]' : 'bg-orange-100'} rounded-full`}></span>
    </div>
  )
}