package com.mdhe.jurvey.survey.schema.text.number;

import com.mdhe.jurvey.survey.schema.SurveyDataPoint;
import com.mdhe.jurvey.survey.schema.SurveySchema;
import jakarta.persistence.Entity;
import jakarta.validation.constraints.NotNull;
import lombok.AccessLevel;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.math.BigDecimal;

@Entity
@NoArgsConstructor(access = AccessLevel.PROTECTED)
public class SurveyDataPointNumber extends SurveyDataPoint {
    @Getter
    @Setter
    @NotNull
    private SurveyDataPointNumType numType;

    @Getter
    @Setter
    private BigDecimal maxValue;

    @Getter
    @Setter
    private BigDecimal minValue;

    @Getter
    @Setter
    private BigDecimal defaultValue;

    public SurveyDataPointNumber(
            String label,
            SurveySchema survey,
            Integer position,
            Boolean isRequired,
            SurveyDataPointNumType numType,
            BigDecimal maxValue,
            BigDecimal minValue,
            BigDecimal defaultValue
    ){
        super(label,survey,position,isRequired);
        this.defaultValue = defaultValue;
        this.numType = numType;
        this.maxValue = maxValue;
        this.minValue = minValue;
    }

}
