import { Injectable } from '@nestjs/common';
import mysql from 'mysql2/promise'
import { Szabadsag } from './szabadsag.js';

const mysqlConnection = mysql.createPool({
  host: 'localhost',
  user: 'root',
  password: '',
  database: 'szabadsagok13e',
});

@Injectable()
export class AppService {
  async getDatabase() {
    const [response] = await mysqlConnection.execute("SELECT nev, kezdoDatum, vegDatum, fizetett, azonosito, indoklas FROM igenyles") 
    const adatok = response as Szabadsag[]
    return {
      adatok
    };
  }

  async ujSzabadsagHozzaadasa(nev: string, kezdoDatum: Date, vegDatum: Date, fizetett: boolean, azonosito: string, igenyles: string){
    await mysqlConnection.execute("INSERT INTO igenyles (nev, kezdoDatum, vegDatum, fizetett, azonosito, indoklas) VALUES(?,?,?,?,?,?)", [nev, kezdoDatum, vegDatum, fizetett, azonosito, igenyles])
  }

}
