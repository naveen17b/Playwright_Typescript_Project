import fs from 'fs';
import { parse } from 'csv-parse/sync';

export class DataProvider {

    static getTestdataFromJson(filePath: string): any {

        try {
            const data: any = JSON.parse(fs.readFileSync(filePath, 'utf8'));
            return data;
        } catch (error) {
            console.error("Error reading JSON file:", error);
            throw error;
        }

    }


    static getTestdataFromCSV(filePath: string): any[] {
    
        try {
            const fileContent: any = fs.readFileSync(filePath, 'utf8');
            return parse(fileContent, {
                columns: true,
                skip_empty_lines: true
            });
        } catch (error) {
            console.error("Error reading CSV file:", error);
            throw error;
        }

    }

}