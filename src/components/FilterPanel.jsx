import { Controller } from 'react-hook-form'
import { CONTINENT_OPTIONS, MIN_CASES_OPTIONS, PERIOD_OPTIONS } from '../data/filters.js'

const inputClass = 'w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm'

function Field({ label, htmlFor, children }) {
    return (
        <div className="flex min-w-[180px] flex-1 flex-col gap-1">
            <label htmlFor={htmlFor} className="text-xs font-medium text-gray-500">
                {label}
            </label>
            {children}
        </div>
    )
}

function SelectField({ name, label, control, options }) {
    return (
        <Field label={label} htmlFor={name}>
            <Controller
                name={name}
                control={control}
                render={({ field }) => (
                    <select id={name} value={field.value} onChange={field.onChange} className={inputClass}>
                        {options.map((option) => (
                            <option key={option.value} value={option.value}>
                                {option.label}
                            </option>
                        ))}
                    </select>
                )}
            />
        </Field>
    )
}

function FilterPanel({ control, onReset }) {
    return (
        <form
            onSubmit={(event) => event.preventDefault()}
            className="mb-6 flex flex-wrap items-end gap-4 rounded-xl border border-gray-200 bg-white p-4"
        >
            <Field label="Search by country" htmlFor="search">
                <Controller
                    name="search"
                    control={control}
                    render={({ field }) => (
                        <input
                            id="search"
                            type="search"
                            value={field.value}
                            onChange={field.onChange}
                            placeholder="e.g. Poland"
                            className={inputClass}
                        />
                    )}
                />
            </Field>

            <SelectField name="continent" label="Continent" control={control} options={CONTINENT_OPTIONS} />
            <SelectField name="minCases" label="Minimum cases" control={control} options={MIN_CASES_OPTIONS} />
            <SelectField name="period" label="Data for" control={control} options={PERIOD_OPTIONS} />

            <button
                type="button"
                onClick={onReset}
                className="rounded-lg border border-gray-300 px-4 py-2 text-sm hover:bg-gray-50"
            >
                Reset filters
            </button>
        </form>
    )
}

export default FilterPanel
