package com.mdhe.jurvey.survey.schema.text.string;

import com.mdhe.jurvey.survey.schema.SurveyDataPoint;
import com.mdhe.jurvey.survey.schema.SurveySchema;
import jakarta.persistence.Entity;
import jakarta.validation.constraints.NotNull;
import lombok.AccessLevel;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Entity
@NoArgsConstructor(access = AccessLevel.PROTECTED)
public class SurveyDataPointString extends SurveyDataPoint {
    @Setter
    @Getter
    @NotNull
    private SurveyDataPointStringType stringType;

    @Setter
    @Getter
    private String defaultValue;

    @Setter
    @Getter
    private Integer minLength;

    @Setter
    @Getter
    private Integer maxLength;

    public SurveyDataPointString(
            String label,
            SurveySchema survey,
            Integer position,
            Boolean isRequired,
            SurveyDataPointStringType stringType,
            Integer maxLength,
            Integer minLength,
            String defaultValue
    ){
        super(label,survey,position,isRequired);
        this.stringType = stringType;
        this.defaultValue = defaultValue;
        this.maxLength = maxLength;
        this.minLength = minLength;
    }
}
