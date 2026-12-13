package com.mdhe.jurvey.survey.controller.types.Datapoint;

import com.mdhe.jurvey.survey.controller.types.Datapoint.select.SelectDataPointDTO;
import com.mdhe.jurvey.survey.controller.types.Datapoint.text.NumTextDataPointDTO;
import com.mdhe.jurvey.survey.controller.types.Datapoint.text.StringTextDataPointDTO;
import com.mdhe.jurvey.survey.schema.SurveyDataPoint;
import com.mdhe.jurvey.survey.schema.select.SurveyDataPointSelect;
import com.mdhe.jurvey.survey.schema.text.number.SurveyDataPointNumber;
import com.mdhe.jurvey.survey.schema.text.string.SurveyDataPointString;

public final class DatapointMapper {
    public static DatapointDTO toDto(SurveyDataPoint dataPoint) {

        if (dataPoint instanceof SurveyDataPointString) {
            return new StringTextDataPointDTO((SurveyDataPointString) dataPoint);
        }
        if (dataPoint instanceof SurveyDataPointNumber) {
            return new NumTextDataPointDTO((SurveyDataPointNumber) dataPoint);
        }

        if (dataPoint instanceof SurveyDataPointSelect) {
            return new SelectDataPointDTO((SurveyDataPointSelect) dataPoint);
        }
        throw new RuntimeException("Unhandled SurveyDataPoint type");
    }
}
