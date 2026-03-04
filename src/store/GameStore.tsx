import { makeAutoObservable } from "mobx";
import { EnumFigureType } from "../utils/Figure";

export class CellModel {
  public readonly x: number;
  public readonly y: number;
  public figure: { type: EnumFigureType } | null;

  constructor(x: number, y: number, figure: { type: EnumFigureType } | null = null) {
    this.x = x;
    this.y = y;
    this.figure = figure;
    makeAutoObservable(this);
  }
}

export class BoardStore {
  cells: CellModel[][] = [];

  constructor() {
    makeAutoObservable(this);
    this.initBoard();
  }

  initBoard() {
    for (let y = 0; y < 10; y++) {
      const row: CellModel[] = [];
      for (let x = 0; x < 10; x++) {
        const cell = new CellModel(x, y);
        // Логика расстановки: только на темные клетки в первых и последних 3 рядах
        if ((x + y) % 2 !== 0) {
          if (y < 3) cell.figure = { type: EnumFigureType.black };
          if (y > 6) cell.figure = { type: EnumFigureType.white };
        }
        row.push(cell);
      }
      this.cells.push(row);
    }
  }
}