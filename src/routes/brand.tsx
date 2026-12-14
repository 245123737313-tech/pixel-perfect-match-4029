import { createFileRoute } from "@tanstack/react-router";
import { Download } from "lucide-react";
import { Intro } from "@/components/matrix-site";
import { metadata } from "@/lib/site";
export const Route = createFileRoute("/brand")({
  head: metadata(
    "Brand assets | Matrix Root",
    "Download official Matrix Root and Via Hostel logos in SVG format.",
    "/brand",
  ),
  component: BrandAssets,
});
function BrandAssets() {
  return (
    <div className="wrap page">
      <Intro label="Brand assets" title="Company logos">
        Use the full wordmark for introductions and the symbol where space is limited. Each download
        is a scalable SVG.
      </Intro>
      <section className="assets">
        {[
          ["Matrix Root", "brand/horizontal"],
          ["Matrix Root symbol", "brand/mark"],
          ["Matrix Root reverse", "brand/reverse"],
          ["Via Hostel", "via-hostel/via-hostel"],
          ["Via Hostel symbol", "via-hostel/symbol"],
          ["Via Hostel reverse", "via-hostel/via-hostel-inverse"],
        ].map(([name, file]) => (
          <a key={file} download={name + ".svg"} href={"/" + file + ".svg"}>
            <div>
              <img src={"/" + file + ".svg"} alt="" />
            </div>
            <span>
              {name}
              <Download size={18} />
            </span>
          </a>
        ))}
      </section>
    </div>
  );
}
