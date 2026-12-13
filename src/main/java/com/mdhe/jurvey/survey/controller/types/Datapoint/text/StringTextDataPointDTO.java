package com.mdhe.jurvey.survey.controller.types.Datapoint.text;

import com.mdhe.jurvey.survey.controller.types.Datapoint.DatapointDTO;
import com.mdhe.jurvey.survey.schema.text.string.SurveyDataPointString;
import com.mdhe.jurvey.survey.schema.text.string.SurveyDataPointStringType;
import jakarta.validation.constraints.NotNull;

public class StringTextDataPointDTO extends DatapointDTO {
    @NotNull
    public SurveyDataPointStringType stringType;

    public String defaultValue;

    public Integer minLength;
    public Integer maxLength;

    public StringTextDataPointDTO(SurveyDataPointString dataPointString){
        super(dataPointString);
        this.stringType = dataPointString.getStringType();
        this.defaultValue = dataPointString.getDefaultValue();
        this.maxLength = dataPointString.getMaxLength();
        this.minLength = dataPointString.getMinLength();
    }
}
