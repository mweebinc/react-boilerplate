import React from "react";
import filterFields from "../../../../filterFields";

const defaultProps = {
    schemas: []
}

function OutputRelation({field, fields, object, target, schemas, indexes}) {
    const schema = schemas.find(s => s.collection === target) || {};
    const _fields = fields || schema.fields || {};
    const defaultIndexes = React.useMemo(() => {
        const items = filterFields(_fields, "_index");
        return items.length > 0 ? items : ['name'];
    }, [_fields]);
    const _indexes = indexes || defaultIndexes;

    const value = object[field];
    const relation = Array.isArray(value)
        ? value
        : value && Array.isArray(value.items)
            ? value.items
            : [];
    if (Array.isArray(relation) && relation.length > 0) {
        const labels = relation
            .filter(item => item && typeof item === 'object')
            .map(item => _indexes
                .map(index => {
                    const value = item[index];
                    if (value && typeof value === 'object') {
                        return value.name || value.id || value._id || '';
                    }
                    return value;
                })
                .filter(value => value !== undefined && value !== null && value !== '')
                .join(' '))
            .filter(Boolean);

        return labels.length > 0 ? labels.join(', ') : null;
    }
    return null;
}

OutputRelation.defaultProps = defaultProps;
export default OutputRelation;
