{
  pkgs ? import <nixpkgs> { },
}:

pkgs.mkShell {
  buildInputs = with pkgs; [
    pkg-config
    libX11
    libXcursor
    libXrandr
    libXi
    libXinerama
    libxkbcommon
    libGL
    vulkan-loader
    alsa-lib
  ];

  LD_LIBRARY_PATH =
    with pkgs;
    lib.makeLibraryPath [
      libX11
      libXcursor
      libXrandr
      libXi
      libXinerama
      libxkbcommon
      libGL
      vulkan-loader
      alsa-lib
    ];
}
