import { Section } from "@/data/types";

interface Props {
  section: Section;
}

export default function GuideSection({ section }: Props) {
  return (
    <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
      <div className="bg-gray-50 border-b border-gray-200 px-5 py-3">
        <h2 className="font-bold text-gray-900 text-lg">{section.title}</h2>
      </div>

      <div className="p-5 space-y-5">
        {section.content.length > 0 && (
          <div className="space-y-2">
            {section.content.map((text, i) => (
              <p key={i} className="text-gray-700 leading-relaxed text-sm">
                {text}
              </p>
            ))}
          </div>
        )}

        {section.steps && section.steps.length > 0 && (
          <div>
            <h3 className="font-semibold text-gray-800 text-sm mb-3">办理步骤</h3>
            <div className="space-y-3">
              {section.steps.map((s) => (
                <div key={s.step} className="flex gap-3">
                  <div className="flex-shrink-0 w-7 h-7 rounded-full bg-red-100 text-red-600 flex items-center justify-center text-sm font-bold">
                    {s.step}
                  </div>
                  <div>
                    <p className="font-medium text-gray-800 text-sm">{s.title}</p>
                    <p className="text-gray-600 text-sm mt-0.5">{s.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {section.documents && section.documents.length > 0 && (
          <div className="bg-blue-50 rounded-lg p-4">
            <h3 className="font-semibold text-blue-800 text-sm mb-2">📄 所需材料</h3>
            <ul className="space-y-1.5">
              {section.documents.map((doc, i) => (
                <li key={i} className="flex items-start gap-2 text-sm">
                  <span className="text-blue-500 mt-0.5">•</span>
                  <span>
                    <span className="font-medium text-blue-900">{doc.name}</span>
                    {doc.note && <span className="text-blue-600 ml-1">— {doc.note}</span>}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {section.tips && section.tips.length > 0 && (
          <div className="bg-green-50 rounded-lg p-4">
            <h3 className="font-semibold text-green-800 text-sm mb-2">💡 实用贴士</h3>
            <ul className="space-y-1.5">
              {section.tips.map((tip, i) => (
                <li key={i} className="flex items-start gap-2 text-sm text-green-800">
                  <span className="mt-0.5">✓</span>
                  <span>{tip}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {section.warnings && section.warnings.length > 0 && (
          <div className="bg-amber-50 rounded-lg p-4">
            <h3 className="font-semibold text-amber-800 text-sm mb-2">⚠️ 注意事项</h3>
            <ul className="space-y-1.5">
              {section.warnings.map((warn, i) => (
                <li key={i} className="flex items-start gap-2 text-sm text-amber-800">
                  <span className="mt-0.5">!</span>
                  <span>{warn}</span>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </div>
  );
}
