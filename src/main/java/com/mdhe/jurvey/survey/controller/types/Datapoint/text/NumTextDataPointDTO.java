package com.mdhe.jurvey.survey.controller.types.Datapoint.text;

import com.mdhe.jurvey.survey.controller.types.Datapoint.DatapointDTO;
import com.mdhe.jurvey.survey.schema.text.number.SurveyDataPointNumType;
import com.mdhe.jurvey.survey.schema.text.number.SurveyDataPointNumber;
import jakarta.validation.constraints.NotNull;

import java.math.BigDecimal;

public class NumTextDataPointDTO extends DatapointDTO {
    @NotNull
    public SurveyDataPointNumType numType;

    public BigDecimal maxValue;

    public BigDecimal minValue;

    public BigDecimal defaultValue;

    public NumTextDataPointDTO(SurveyDataPointNumber dataPointNumber){
        super(dataPointNumber);
        this.numType = dataPointNumber.getNumType();
        this.maxValue = dataPointNumber.getMaxValue();
        this.minValue = dataPointNumber.getMinValue();
        this.defaultValue = dataPointNumber.getDefaultValue();
    }

}
