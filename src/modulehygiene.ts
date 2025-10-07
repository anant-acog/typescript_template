import type { ConfigType } from "dayjs";
import dayjs from "dayjs";

function parseDate(input: ConfigType) {
  const d = dayjs(input);
  console.log(d.format("YYYY-MM-DD"));
}

parseDate("2025-10-06");      
parseDate(new Date());          
parseDate(dayjs());
