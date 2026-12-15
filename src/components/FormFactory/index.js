import React from "react";
import InputFactory from "../InputFactory";
import FormTab from "./FormTab";
import checkCondition from "../../checkCondition";
import toDisplayCase from "../../toDisplayCase";

function group(schema) {
    const {fields, sections} = schema;
    const groups = {
        "General": {}
    };
    for (const key in fields) {
        const options = fields[key];
        if (sections && sections[options.section]) {
            groups[options.section] = groups[options.section] || {};
            groups[options.section][key] = options;
        } else {
            groups["General"][key] = options;
        }
    }
    return groups;
}

function compareLength(length, operator) {
    if (operator.$gt !== undefined) return length > operator.$gt;
    if (operator.$gte !== undefined) return length >= operator.$gte;
    if (operator.$lt !== undefined) return length < operator.$lt;
    if (operator.$lte !== undefined) return length <= operator.$lte;
    if (operator.$eq !== undefined) return length === operator.$eq;
    if (operator.$ne !== undefined) return length !== operator.$ne;
    return length > 0;
}

function shouldDisableField(condition, object) {
    if (!condition || typeof condition !== "object") return false;

    for (const [fieldName, conditionValue] of Object.entries(condition)) {
        const fieldValue = object?.[fieldName];

        if (conditionValue?.$exists !== undefined) {
            const exists = Array.isArray(fieldValue)
                ? fieldValue.length > 0
                : fieldValue !== null && typeof fieldValue === "object"
                    ? Object.keys(fieldValue).length > 0
                    : fieldValue !== undefined && fieldValue !== "";
            if (exists !== conditionValue.$exists) return false;
            continue;
        }

        if (conditionValue?.$length !== undefined) {
            const length = Array.isArray(fieldValue) ? fieldValue.length : 0;
            if (!compareLength(length, conditionValue.$length)) return false;
            continue;
        }

        if (conditionValue === true) {
            if (Array.isArray(fieldValue)) {
                if (fieldValue.length === 0) return false;
            } else if (fieldValue && typeof fieldValue === "object") {
                if (Object.keys(fieldValue).length === 0) return false;
            } else if (fieldValue === null || fieldValue === undefined || fieldValue === "") {
                return false;
            }
            continue;
        }

        if (!checkCondition({if: {[fieldName]: conditionValue}}, object)) return false;
    }

    return true;
}

const defaultProps = {
    className: "col-md-4",
    excludeFields: [],
    hasLabel: true
};

function FormFactory({className, schema, object, onChange, excludeFields, hasLabel, roles, ...props}) {
    const tabs = schema.tabs;
    const initialTab = tabs && Object.keys(tabs).length > 0 ? Object.keys(tabs)[0] : null;
    const [_tab, setTab] = React.useState(initialTab);
    const sections = schema.sections || {};
    const groups = group(schema);
    const excludedFields = Array.isArray(excludeFields) ? excludeFields : [];

    return (<>
        <FormTab
            roles={roles}
            onSet={setTab}
            tabs={tabs}
            object={object}
        />
        {Object.keys(groups).map(key => {
            const fields = groups[key];
            const {label} = sections[key] || {};
            const components = Object.keys(fields).map(field => {
                if (excludedFields.includes(field)) return null;
                const conditions = fields[field].if || fields[field].or || fields[field].and;
                if (conditions && !checkCondition(fields[field], object)) {
                    return null;
                }
                let {
                    type,
                    pattern,
                    write,
                    tab,
                    col,
                    _io,
                    _required,
                    required,
                    disabled: staticDisabled,
                    disabledIf,
                    disabledOr,
                    disabledAnd,
                    ...options
                } = fields[field];
                if ((_tab && tab) && (_tab !== tab)) return null;
                if (write === false || _io === false) return null;
                if (field === 'password') {
                    type = "Password";
                }
                let isDisabled = props.disabled === true || staticDisabled === true;
                if (!isDisabled) {
                    if (disabledIf) {
                        isDisabled = shouldDisableField(disabledIf, object);
                    } else if (Array.isArray(disabledOr)) {
                        isDisabled = disabledOr.some(condition => shouldDisableField(condition, object));
                    } else if (Array.isArray(disabledAnd)) {
                        isDisabled = disabledAnd.every(condition => shouldDisableField(condition, object));
                    }
                }
                const __required = props.required ?? _required ?? required;
                return (<div
                    className={col || className}
                    key={field}>
                    {(type !== 'Boolean' && hasLabel) &&
                        <label className="form-label fs-sm">
                            {options.label || toDisplayCase(field)} {__required && <span className="text-danger">*</span>}
                        </label>
                    }
                    {props.componentFactory ? React.createElement(props.componentFactory, {
                        object: object,
                        field: field,
                        onChange: onChange,
                        type: type,
                        required: __required,
                        ...options,
                        ...props,
                        disabled: isDisabled
                    }) : <InputFactory
                        object={object}
                        field={field}
                        onChange={onChange}
                        type={type}
                        required={__required}
                        {...options}
                        {...props}
                        disabled={isDisabled}
                    />}
                </div>);
            }).filter(component => component);
            return (<React.Fragment key={key}>
                {(components.length > 0 && Object.keys(sections).length > 0) && (<div className="col-12">
                    <p className="small fw-bold mb-0 ms-1">{label || key}</p>
                    <hr/>
                </div>)}
                {components}
            </React.Fragment>);
        })}
    </>);
}

FormFactory.defaultProps = defaultProps;
export default FormFactory;
