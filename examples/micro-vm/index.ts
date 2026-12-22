import * as digitalocean from "@cloudyskysoftware/pulumi-digitalocean-native";

const testMicroVm = new digitalocean.microvms.v2.Microvm("echo-server", {
    autoPause: {
        enabled: true,
        idleTimeout: "5m",
    },
    autoResume: true,
    ingress: true,
    httpPort: 8080,
    httpProtocol: "http",
    networking: "public",
    region: "mkc1",
    size: {
        cpu: 1,
        memory: 2 * 1024,
    },
    source: {
        ociRef: "docker.io/ealen/echo-server:latest",
    },
    tags: ["test"],
});

export const testMicroVmUrls = testMicroVm.microvm.apply((vm) => vm?.urls);
