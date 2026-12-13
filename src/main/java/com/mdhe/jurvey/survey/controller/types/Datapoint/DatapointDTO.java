package com.mdhe.jurvey.survey.controller.types.Datapoint;

import com.fasterxml.jackson.annotation.JsonSubTypes;
import com.fasterxml.jackson.annotation.JsonTypeInfo;
import com.mdhe.jurvey.survey.controller.types.Datapoint.select.SelectDataPointDTO;
import com.mdhe.jurvey.survey.controller.types.Datapoint.text.NumTextDataPointDTO;
import com.mdhe.jurvey.survey.controller.types.Datapoint.text.StringTextDataPointDTO;
import com.mdhe.jurvey.survey.schema.SurveyDataPoint;
import io.swagger.v3.oas.annotations.media.DiscriminatorMapping;
import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.validation.constraints.NotNull;

import java.time.LocalDateTime;

@JsonTypeInfo(
        use= JsonTypeInfo.Id.NAME,
        include = JsonTypeInfo.As.PROPERTY,
        property = "type",
        visible = false
)
@JsonSubTypes(
        {
                @JsonSubTypes.Type(value = StringTextDataPointDTO.class, name = "string"),
                @JsonSubTypes.Type(value = NumTextDataPointDTO.class, name="number"),
                @JsonSubTypes.Type(value = SelectDataPointDTO.class, name = "select")
        }
)
@Schema(
     discriminatorProperty = "type",
     oneOf = {StringTextDataPointDTO.class, NumTextDataPointDTO.class, SelectDataPointDTO.class},
     discriminatorMapping = {
             @DiscriminatorMapping(value="string", schema = StringTextDataPointDTO.class),
             @DiscriminatorMapping(value="number", schema = NumTextDataPointDTO.class),
             @DiscriminatorMapping(value="select", schema = SelectDataPointDTO.class)
     }
)
public abstract class DatapointDTO {
    @NotNull
    public String id;
    @NotNull
    public String label;
    @NotNull
    public String surveyId;
    @NotNull
    public Integer position;
    @NotNull
    public Boolean isRequired;
    public LocalDateTime createdAt;
    public LocalDateTime updatedAt;
    public DatapointDTO(SurveyDataPoint dataPoint){
        this.id = dataPoint.getId();
        this.label = dataPoint.getLabel();
        this.surveyId = dataPoint.getSurvey().getId();
        this.position = dataPoint.getPosition();
        this.isRequired = dataPoint.getIsRequired();
        this.createdAt = dataPoint.getCreatedAt();
        this.updatedAt = dataPoint.getUpdatedAt();
    }

    protected DatapointDTO(){}
}
