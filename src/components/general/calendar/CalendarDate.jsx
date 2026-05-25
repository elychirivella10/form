"use client";
import React, { useEffect } from "react";
import '@/css/bulma-calendar.css';
import moment from "moment";
import alerta from "@/components/general/alert/Alert";



function Calendar({type, range, getDate,nameObjeto, name, date}) {
  
  useEffect(() => {
    let isMounted = true;

    import("bulma-calendar/dist/js/bulma-calendar.min").then(({ default: bulmaCalendar }) => {
      if (!isMounted) {
        return;
      }

      const calendars = bulmaCalendar.attach('[type="date"]', {});

      calendars.forEach((calendar) => {
        calendar.on("date:selected", (date) => {
          date("2022-05-12");
        });
      });

      const element = document.querySelector("#" + name);

      if (element && element.bulmaCalendar) {
        element.bulmaCalendar.on("select", (datepicker) => {
          const date = moment(datepicker.data.datePicker.date.start);
          const newDate = date.format("YYYY-MM-DD");
          const val = moment().format("YYYY-MM-DD");

          if (val < newDate) {
            alerta.open({ type: "error", message: "Fecha ingresada no puede ser mayor al dia de hoy" });
          } else {
            getDate(newDate);
          }
        });
      }
    });

    return () => {
      isMounted = false;
    };
  }, []);

  return (
    <div className="field is-small">
        <div className="control is-small">
            <input id={name} className="is-small" data-display-mode="dialog" type="date" color = "is-info" data-date-format="dd-MM-yyyy"/>
        </div>
    </div>
  );
}



export default Calendar;
