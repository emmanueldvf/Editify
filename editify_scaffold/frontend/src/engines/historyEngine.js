export class HistoryManager {
  constructor(initialState = []) {
    this.history = [initialState];
    this.pointer = 0;
  }

  push(state) {
    this.history = this.history.slice(0, this.pointer + 1);
    this.history.push(JSON.parse(JSON.stringify(state)));
    this.pointer++;
  }

  undo() {
    if (this.pointer > 0) {
      this.pointer--;
    }
    return this.history[this.pointer];
  }

  redo() {
    if (this.pointer < this.history.length - 1) {
      this.pointer++;
    }
    return this.history[this.pointer];
  }
}
