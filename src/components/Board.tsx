import { FC } from 'react'
import { Figure } from './Figure'
import { EnumFigureType } from '../utils/Figure'

export const Board: FC = () => {
  return (
    <div className='grid grid-cols-10 grid-rows-10 h-[80vh] w-[80vh] border p-2'>
      <Figure type={EnumFigureType.black} />
      <Figure type={EnumFigureType.black} />
      <Figure type={EnumFigureType.black} />
      <Figure type={EnumFigureType.black} />
      <Figure type={EnumFigureType.black} />
      <Figure type={EnumFigureType.black} />
      <Figure type={EnumFigureType.black} />
      <Figure type={EnumFigureType.black} />
      <Figure type={EnumFigureType.black} />
      <Figure type={EnumFigureType.black} />
      <Figure type={EnumFigureType.black} />
      <Figure type={EnumFigureType.black} />
      <Figure type={EnumFigureType.white} />
      <Figure type={EnumFigureType.white} />
      <Figure type={EnumFigureType.white} />
      <Figure type={EnumFigureType.white} />
      <Figure type={EnumFigureType.white} />
      <Figure type={EnumFigureType.white} />
      <Figure type={EnumFigureType.white} />
      <Figure type={EnumFigureType.white} />
      <Figure type={EnumFigureType.white} />
      <Figure type={EnumFigureType.white} />
      <Figure type={EnumFigureType.white} />
      <Figure type={EnumFigureType.white} />
    </div>
  )
}