function isPlainObject(value) {
    return value !== null && typeof value === 'object' && !Array.isArray(value);
}

function matchLengthCondition(condition, length) {
    if (typeof condition === 'number') {
        return length === condition;
    }
    if (isPlainObject(condition)) {
        if (condition.gt !== undefined && !(length > condition.gt)) return false;
        if (condition.gte !== undefined && !(length >= condition.gte)) return false;
        if (condition.lt !== undefined && !(length < condition.lt)) return false;
        if (condition.lte !== undefined && !(length <= condition.lte)) return false;
        return true;
    }
    return false;
}

function matchValue(expected, actual) {
    if (isPlainObject(expected)) {
        if (!isPlainObject(actual) && !Array.isArray(actual)) {
            return false;
        }

        if (expected.length !== undefined) {
            return Array.isArray(actual) &&
                matchLengthCondition(expected.length, actual.length);
        }

        const hasLengthOp = ['gt', 'gte', 'lt', 'lte'].some(
            op => expected[op] !== undefined
        );
        if (hasLengthOp) {
            return Array.isArray(actual) &&
                matchLengthCondition(expected, actual.length);
        }

        if (expected.includes !== undefined) {
            return Array.isArray(actual) &&
                actual.includes(expected.includes);
        }

        if (expected.some !== undefined) {
            return Array.isArray(actual) &&
                actual.some(item =>
                    matchValue(expected.some, item)
                );
        }

        if (expected.every !== undefined) {
            return Array.isArray(actual) &&
                actual.every(item =>
                    matchValue(expected.every, item)
                );
        }

        return Object.keys(expected).every(key =>
            matchValue(expected[key], actual[key])
        );
    }

    return actual === expected;
}

function checkIfCondition(condition, object) {
    if (condition.not) {
        return !checkIfCondition(condition.not, object);
    }
    return Object.keys(condition).every(field =>
        matchValue(condition[field], object[field])
    );
}

function checkConditions(conditions, object, operator) {
    const method = operator === 'and' ? 'every' : 'some';
    return conditions[method](cond => checkCondition(cond, object));
}

function checkCondition(options, object) {
    if (options.if) {
        return checkIfCondition(options.if, object);
    }
    if (options.or) {
        return checkConditions(options.or, object, 'or');
    }
    if (options.and) {
        return checkConditions(options.and, object, 'and');
    }
    return false;
}
export default checkCondition;
