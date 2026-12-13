package com.mdhe.jurvey.survey.service;

import com.mdhe.jurvey.identity.schema.AppUser;
import com.mdhe.jurvey.survey.controller.types.Datapoint.DatapointDTO;
import com.mdhe.jurvey.survey.controller.types.Datapoint.DatapointMapper;
import com.mdhe.jurvey.survey.controller.types.Datapoint.select.SelectDataPointDTO;
import com.mdhe.jurvey.survey.controller.types.Datapoint.text.NumTextDataPointDTO;
import com.mdhe.jurvey.survey.controller.types.Datapoint.text.StringTextDataPointDTO;
import com.mdhe.jurvey.survey.repository.SurveyDataPointRepository;
import com.mdhe.jurvey.survey.repository.SurveyRepository;
import com.mdhe.jurvey.survey.schema.SurveyDataPoint;
import com.mdhe.jurvey.survey.schema.SurveySchema;
import com.mdhe.jurvey.survey.schema.select.SurveyDataPointSelect;
import com.mdhe.jurvey.survey.schema.select.SurveySelectValue;
import com.mdhe.jurvey.survey.schema.text.number.SurveyDataPointNumber;
import com.mdhe.jurvey.survey.schema.text.string.SurveyDataPointString;
import lombok.AllArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@AllArgsConstructor
@Slf4j
public class SurveyDataPointService {
    private final SurveyDataPointRepository surveyDataPointRepository;
    private final SurveyRepository surveyRepository;

    private final SurveySelectValueService surveySelectValueService;
    private final SurveyService surveyService;

    public void checkDataPointExists(String surveyId, String label) {
        var optionalSurvey = surveyRepository.findById(surveyId);
        if (optionalSurvey.isEmpty()) {
            throw new RuntimeException("Survey not found");
        }
        var exists = surveyDataPointRepository.existsBySurveyIdAndLabel(surveyId, label);
        if (exists) {
            throw new RuntimeException("Datapoint with name already exists");
        }
    }

    /**
     * Use this method to get a new SurveyDataPoint object from a DTO
     * THIS IS USED ONLY TO GET NEW ONES, NOT FETCH FROM DATABASE
     *
     * @param dto
     * @param survey The survey entity that this dto is a part of DO NOT PASS INCORRECT SURVEY
     * @return
     */
    public static SurveyDataPoint newFromDto(DatapointDTO dto, SurveySchema survey) {

        if (dto instanceof NumTextDataPointDTO numDto) {
            return new SurveyDataPointNumber(numDto.label, survey, numDto.position, numDto.isRequired, numDto.numType, numDto.maxValue, numDto.minValue, numDto.defaultValue);
        }
        if (dto instanceof StringTextDataPointDTO strDto) {
            return new SurveyDataPointString(strDto.label, survey, strDto.position, strDto.isRequired, strDto.stringType, strDto.maxLength, strDto.minLength, strDto.defaultValue);
        }

        if (dto instanceof SelectDataPointDTO) {
            SurveyDataPointSelect selectDataPoint = new SurveyDataPointSelect(dto.label, survey, dto.position, dto.isRequired);
            List<String> allowedValues = ((SelectDataPointDTO) dto).allowedValues;
            allowedValues.forEach(allowedValue -> {
                new SurveySelectValue(allowedValue, selectDataPoint);
            });
            return selectDataPoint;
        }
        throw new RuntimeException("Unhandled SurveyDTO instance");
    }

    protected static DatapointDTO toDataPointDTO(SurveyDataPoint surveyDataPoint) {
        return DatapointMapper.toDto(surveyDataPoint);
    }
}
