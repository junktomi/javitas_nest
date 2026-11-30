import { Body, Controller, Get, Post, Render } from '@nestjs/common';
import { AppService } from './app.service.js';
import type { ujSzabadsagDTO } from './ujSzabadsag.dto.js';

@Controller()
export class AppController {
  constructor(private readonly appService: AppService) {}

  @Get()
  @Render('index')
  async getDatabase() {
    return {
      szabadsagok: await this.appService.getDatabase(),
      errors: [],
      success: "",
    }
  }

  @Post()
  @Render('index')
  async ujSzabadsag(@Body() body: ujSzabadsagDTO){
    let errors = []
    if(!body.nev || !body.kezdoDatum || !body.vegDatum || !body.azonosito || !body.indoklas){
      errors.push("Minden mezőnek kitöltöttnek kell legyen!")
    }
    
    const kezdoDatum = new Date(body.kezdoDatum)
    const vegDatum = new Date(body.vegDatum)
    if((kezdoDatum.getTime())>(vegDatum.getTime())){
      errors.push("A kezdődátum nem lehet a végdátum után!")
    }
    const azonositoRegex = /[A-Z]{3}-[1-9]{3}/
    if(!azonositoRegex.test(body.azonosito)){
      errors.push("Nem megfelelő azonosító, segítség: BBB-SSS forma, ahol B angol ABC nagybetű, S pedig 1-9 számjegy")
    }
    if((body.indoklas.length)<30){
      errors.push("Az indoklás minimum 30 karakternek kell legyen!")
    }

    const fizetett = body.fizetett?true:false

    if (errors.length > 0){
      return{
        szabadsagok: await this.appService.getDatabase(),
        success: "",
        errors,
        nev: body.nev,
        kezdoDatum: body.kezdoDatum,
        vegDatum: body.vegDatum,
        fizetett: fizetett,
        azonosito: body.azonosito,
        indoklas: body.indoklas
      }
      
    } else{
      await this.appService.ujSzabadsagHozzaadasa(body.nev, kezdoDatum, vegDatum, fizetett, body.azonosito, body.indoklas)
      return{
        szabadsagok: await this.appService.getDatabase(),
        errors: [],
        success: "Sikeres feltöltés!"
      }
    }
  }
}
