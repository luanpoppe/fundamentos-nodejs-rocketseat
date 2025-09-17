export class Database {
  #database = {};

  select(table) {
    const data = this.#database[table] ?? [];

    return data;
  }

  insert(table, data) {
    const databaseTable = this.#database[table];
    if (Array.isArray(databaseTable)) {
      databaseTable.push(data);
    } else {
      databaseTable = [data];
    }

    return data;
  }
}
