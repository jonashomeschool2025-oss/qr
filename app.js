const $ = (id) => document.getElementById(id);

const controls = {
  data: $("qr-data"),
  size: $("qr-size"),
  margin: $("qr-margin"),
  dotsType: $("dots-type"),
  cornersSquareType: $("corners-square-type"),
  fgColor: $("fg-color"),
  bgColor: $("bg-color"),
  gradStart: $("grad-start"),
  gradEnd: $("grad-end"),
  useGradient: $("use-gradient"),
  transparentBg: $("transparent-bg"),
  logoUrl: $("logo-url"),
};

const statusEl = $("status");
const stage = $("qr-stage");

const qrCode = new QRCodeStyling({
  width: 320,
  height: 320,
  type: "svg",
  data: "https://developer.apple.com/design/human-interface-guidelines",
  margin: 18,
  imageOptions: {
    crossOrigin: "anonymous",
    margin: 6,
    imageSize: 0.25,
  },
  dotsOptions: {
    color: "#121212",
    type: "rounded",
  },
  cornersSquareOptions: {
    type: "extra-rounded",
    color: "#121212",
  },
  backgroundOptions: {
    color: "#ffffff",
  },
});

qrCode.append(stage);
controls.data.value = "https://developer.apple.com/design/human-interface-guidelines";

function optionsFromUI() {
  const useGradient = controls.useGradient.checked;
  const transparentBg = controls.transparentBg.checked;

  return {
    width: Number(controls.size.value),
    height: Number(controls.size.value),
    margin: Number(controls.margin.value),
    data: controls.data.value.trim() || "https://example.com",
    image: controls.logoUrl.value.trim() || undefined,
    dotsOptions: useGradient
      ? {
          type: controls.dotsType.value,
          gradient: {
            type: "linear",
            rotation: Math.PI / 4,
            colorStops: [
              { offset: 0, color: controls.gradStart.value },
              { offset: 1, color: controls.gradEnd.value },
            ],
          },
        }
      : {
          type: controls.dotsType.value,
          color: controls.fgColor.value,
        },
    cornersSquareOptions: {
      type: controls.cornersSquareType.value,
      color: controls.fgColor.value,
    },
    cornersDotOptions: {
      type: "dot",
      color: controls.fgColor.value,
    },
    backgroundOptions: {
      color: transparentBg ? "transparent" : controls.bgColor.value,
    },
  };
}

function render() {
  try {
    qrCode.update(optionsFromUI());
    statusEl.textContent = "Generated";
  } catch (error) {
    statusEl.textContent = "Invalid input";
    console.error(error);
  }
}

$("generate").addEventListener("click", render);
$("download-png").addEventListener("click", () => qrCode.download({ extension: "png", name: "apple-qr" }));
$("download-svg").addEventListener("click", () => qrCode.download({ extension: "svg", name: "apple-qr" }));

Object.values(controls).forEach((el) => {
  const event = el.type === "text" || el.type === "url" ? "input" : "change";
  el.addEventListener(event, render);
});

render();
