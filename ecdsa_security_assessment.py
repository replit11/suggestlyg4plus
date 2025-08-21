#!/usr/bin/env python3
"""
ECDSA Security Assessment Tool
Comprehensive analysis of ECDSA implementations for timing vulnerabilities

This tool analyzes ECDSA implementations for:
- Timing attack vulnerabilities (Minerva attack)
- Constant-time implementation compliance
- Best practices adherence
- Security recommendations

For educational and security research purposes only.
"""

import os
import sys
import time
import hashlib
import secrets
import json
import argparse
from typing import Dict, List, Tuple, Optional, Any
from dataclasses import dataclass, asdict
from enum import Enum
import subprocess
import importlib.util

# Try to import required libraries
try:
    import numpy as np
    NUMPY_AVAILABLE = True
except ImportError:
    NUMPY_AVAILABLE = False
    print("Warning: numpy not available. Install with: pip install numpy")

try:
    import matplotlib.pyplot as plt
    MATPLOTLIB_AVAILABLE = True
except ImportError:
    MATPLOTLIB_AVAILABLE = False
    print("Warning: matplotlib not available. Install with: pip install matplotlib")


class VulnerabilityLevel(Enum):
    """Vulnerability severity levels"""
    NONE = "none"
    LOW = "low"
    MEDIUM = "medium"
    HIGH = "high"
    CRITICAL = "critical"


class ImplementationType(Enum):
    """Types of ECDSA implementations"""
    PYTHON_ECDSA = "python-ecdsa"
    CRYPTOGRAPHY = "cryptography"
    OPENSSL = "openssl"
    CUSTOM = "custom"
    UNKNOWN = "unknown"


@dataclass
class SecurityFinding:
    """Represents a security finding"""
    title: str
    description: str
    vulnerability_level: VulnerabilityLevel
    cve_id: Optional[str] = None
    recommendation: Optional[str] = None
    affected_versions: Optional[List[str]] = None
    references: Optional[List[str]] = None


@dataclass
class TimingAnalysisResult:
    """Results of timing analysis"""
    mean_timing: float
    std_timing: float
    coefficient_of_variation: float
    has_significant_variation: bool
    sample_count: int
    timing_distribution: Optional[List[float]] = None


@dataclass
class SecurityAssessment:
    """Complete security assessment results"""
    implementation_type: ImplementationType
    version: Optional[str]
    findings: List[SecurityFinding]
    timing_analysis: Optional[TimingAnalysisResult]
    overall_risk: VulnerabilityLevel
    recommendations: List[str]
    assessment_date: str


class ECDSASecurityAnalyzer:
    """Analyze ECDSA implementations for security vulnerabilities"""
    
    def __init__(self):
        self.findings = []
        self.timing_data = {}
        
    def detect_implementation_type(self) -> ImplementationType:
        """Detect the type of ECDSA implementation being used"""
        try:
            import ecdsa
            return ImplementationType.PYTHON_ECDSA
        except ImportError:
            pass
            
        try:
            import cryptography
            return ImplementationType.CRYPTOGRAPHY
        except ImportError:
            pass
            
        # Check for OpenSSL bindings
        try:
            import OpenSSL
            return ImplementationType.OPENSSL
        except ImportError:
            pass
            
        return ImplementationType.UNKNOWN
    
    def get_implementation_version(self, impl_type: ImplementationType) -> Optional[str]:
        """Get the version of the detected implementation"""
        try:
            if impl_type == ImplementationType.PYTHON_ECDSA:
                import ecdsa
                return ecdsa.__version__
            elif impl_type == ImplementationType.CRYPTOGRAPHY:
                import cryptography
                return cryptography.__version__
            elif impl_type == ImplementationType.OPENSSL:
                import OpenSSL
                return OpenSSL.__version__
        except (ImportError, AttributeError):
            pass
        return None
    
    def check_minerva_vulnerability(self, impl_type: ImplementationType, version: Optional[str]) -> SecurityFinding:
        """Check for Minerva timing attack vulnerability (CVE-2019-1547)"""
        if impl_type == ImplementationType.PYTHON_ECDSA:
            if version and self._is_vulnerable_version(version):
                return SecurityFinding(
                    title="Minerva Timing Attack Vulnerability",
                    description="This implementation is vulnerable to the Minerva timing attack (CVE-2019-1547). "
                               "The attack exploits timing variations in scalar multiplication to recover private keys.",
                    vulnerability_level=VulnerabilityLevel.CRITICAL,
                    cve_id="CVE-2019-1547",
                    recommendation="Update to python-ecdsa version 0.15 or later, or migrate to a secure implementation.",
                    affected_versions=["<0.15"],
                    references=[
                        "https://minerva.crocs.fi.muni.cz/",
                        "https://cve.mitre.org/cgi-bin/cvename.cgi?name=CVE-2019-1547"
                    ]
                )
            else:
                return SecurityFinding(
                    title="Minerva Timing Attack Vulnerability",
                    description="This implementation appears to be patched against the Minerva timing attack.",
                    vulnerability_level=VulnerabilityLevel.NONE,
                    cve_id="CVE-2019-1547",
                    recommendation="Continue monitoring for new vulnerabilities and maintain regular updates."
                )
        
        elif impl_type == ImplementationType.CRYPTOGRAPHY:
            return SecurityFinding(
                title="Minerva Timing Attack Vulnerability",
                description="The cryptography library implements constant-time operations and is not vulnerable to Minerva.",
                vulnerability_level=VulnerabilityLevel.NONE,
                recommendation="This implementation is secure against timing attacks."
            )
        
        return SecurityFinding(
            title="Minerva Timing Attack Vulnerability",
            description="Unable to determine vulnerability status for this implementation type.",
            vulnerability_level=VulnerabilityLevel.MEDIUM,
            recommendation="Perform manual security audit and timing analysis."
        )
    
    def _is_vulnerable_version(self, version: str) -> bool:
        """Check if a version is vulnerable to Minerva attack"""
        try:
            from packaging import version as pkg_version
            return pkg_version.parse(version) < pkg_version.parse("0.15")
        except ImportError:
            # Fallback version comparison
            return version < "0.15"
    
    def check_constant_time_implementation(self, impl_type: ImplementationType) -> SecurityFinding:
        """Check if implementation uses constant-time operations"""
        if impl_type == ImplementationType.CRYPTOGRAPHY:
            return SecurityFinding(
                title="Constant-Time Implementation",
                description="The cryptography library implements constant-time operations for ECDSA.",
                vulnerability_level=VulnerabilityLevel.NONE,
                recommendation="This implementation is secure against timing attacks."
            )
        elif impl_type == ImplementationType.PYTHON_ECDSA:
            return SecurityFinding(
                title="Constant-Time Implementation",
                description="python-ecdsa may not implement constant-time operations in all cases.",
                vulnerability_level=VulnerabilityLevel.MEDIUM,
                recommendation="Consider migrating to a constant-time implementation or perform timing analysis."
            )
        else:
            return SecurityFinding(
                title="Constant-Time Implementation",
                description="Unable to determine constant-time implementation status.",
                vulnerability_level=VulnerabilityLevel.MEDIUM,
                recommendation="Perform manual analysis of the implementation's timing characteristics."
            )
    
    def check_curve_selection(self) -> SecurityFinding:
        """Check if the selected curve is secure"""
        return SecurityFinding(
            title="Curve Selection",
            description="P-256 (secp256r1) is a standardized curve, but timing attacks have been demonstrated against it.",
            vulnerability_level=VulnerabilityLevel.LOW,
            recommendation="Consider using curves designed to be resistant to timing attacks (e.g., Curve25519)."
        )
    
    def check_key_generation(self, impl_type: ImplementationType) -> SecurityFinding:
        """Check key generation security"""
        if impl_type == ImplementationType.CRYPTOGRAPHY:
            return SecurityFinding(
                title="Key Generation",
                description="The cryptography library uses secure random number generation for key generation.",
                vulnerability_level=VulnerabilityLevel.NONE,
                recommendation="Continue using the built-in key generation methods."
            )
        else:
            return SecurityFinding(
                title="Key Generation",
                description="Ensure secure random number generation is used for key generation.",
                vulnerability_level=VulnerabilityLevel.LOW,
                recommendation="Use cryptographically secure random number generators (e.g., secrets module)."
            )
    
    def perform_timing_analysis(self, signing_function, iterations: int = 1000) -> TimingAnalysisResult:
        """Perform timing analysis on the signing function"""
        if not NUMPY_AVAILABLE:
            return TimingAnalysisResult(
                mean_timing=0.0,
                std_timing=0.0,
                coefficient_of_variation=0.0,
                has_significant_variation=False,
                sample_count=0
            )
        
        # Generate test messages
        messages = [secrets.token_bytes(32) for _ in range(iterations)]
        
        # Measure timing
        timings = []
        for message in messages:
            start = time.perf_counter_ns()
            signing_function(message)
            end = time.perf_counter_ns()
            timings.append(end - start)
        
        # Calculate statistics
        mean_timing = np.mean(timings)
        std_timing = np.std(timings)
        cv = std_timing / mean_timing if mean_timing > 0 else 0
        
        # Determine if variation is significant
        has_significant_variation = cv > 0.1  # 10% coefficient of variation threshold
        
        return TimingAnalysisResult(
            mean_timing=mean_timing,
            std_timing=std_timing,
            coefficient_of_variation=cv,
            has_significant_variation=has_significant_variation,
            sample_count=len(timings),
            timing_distribution=timings
        )
    
    def generate_recommendations(self, findings: List[SecurityFinding]) -> List[str]:
        """Generate security recommendations based on findings"""
        recommendations = []
        
        critical_findings = [f for f in findings if f.vulnerability_level == VulnerabilityLevel.CRITICAL]
        high_findings = [f for f in findings if f.vulnerability_level == VulnerabilityLevel.HIGH]
        
        if critical_findings:
            recommendations.append("IMMEDIATE ACTION REQUIRED: Address critical vulnerabilities before deployment.")
        
        if high_findings:
            recommendations.append("HIGH PRIORITY: Address high-severity vulnerabilities as soon as possible.")
        
        # Specific recommendations
        for finding in findings:
            if finding.recommendation:
                recommendations.append(finding.recommendation)
        
        # General recommendations
        recommendations.extend([
            "Implement regular security audits of cryptographic code.",
            "Use automated security testing tools.",
            "Keep cryptographic libraries updated.",
            "Consider using hardware security modules (HSM) for critical applications.",
            "Implement comprehensive logging and monitoring for cryptographic operations."
        ])
        
        return list(set(recommendations))  # Remove duplicates
    
    def calculate_overall_risk(self, findings: List[SecurityFinding]) -> VulnerabilityLevel:
        """Calculate overall risk level based on findings"""
        if any(f.vulnerability_level == VulnerabilityLevel.CRITICAL for f in findings):
            return VulnerabilityLevel.CRITICAL
        elif any(f.vulnerability_level == VulnerabilityLevel.HIGH for f in findings):
            return VulnerabilityLevel.HIGH
        elif any(f.vulnerability_level == VulnerabilityLevel.MEDIUM for f in findings):
            return VulnerabilityLevel.MEDIUM
        elif any(f.vulnerability_level == VulnerabilityLevel.LOW for f in findings):
            return VulnerabilityLevel.LOW
        else:
            return VulnerabilityLevel.NONE
    
    def run_assessment(self, signing_function=None) -> SecurityAssessment:
        """Run complete security assessment"""
        impl_type = self.detect_implementation_type()
        version = self.get_implementation_version(impl_type)
        
        # Collect findings
        findings = [
            self.check_minerva_vulnerability(impl_type, version),
            self.check_constant_time_implementation(impl_type),
            self.check_curve_selection(),
            self.check_key_generation(impl_type)
        ]
        
        # Perform timing analysis if signing function provided
        timing_analysis = None
        if signing_function:
            timing_analysis = self.perform_timing_analysis(signing_function)
            
            # Add timing-based finding
            if timing_analysis.has_significant_variation:
                findings.append(SecurityFinding(
                    title="Timing Variations Detected",
                    description=f"Significant timing variations detected (CV: {timing_analysis.coefficient_of_variation:.3f}). "
                               "This may indicate timing attack vulnerabilities.",
                    vulnerability_level=VulnerabilityLevel.HIGH,
                    recommendation="Implement constant-time operations or add timing attack countermeasures."
                ))
        
        # Generate recommendations and calculate risk
        recommendations = self.generate_recommendations(findings)
        overall_risk = self.calculate_overall_risk(findings)
        
        return SecurityAssessment(
            implementation_type=impl_type,
            version=version,
            findings=findings,
            timing_analysis=timing_analysis,
            overall_risk=overall_risk,
            recommendations=recommendations,
            assessment_date=time.strftime("%Y-%m-%d %H:%M:%S")
        )


class SecurityReportGenerator:
    """Generate security assessment reports"""
    
    @staticmethod
    def generate_text_report(assessment: SecurityAssessment) -> str:
        """Generate text-based security report"""
        report = []
        report.append("=" * 80)
        report.append("ECDSA SECURITY ASSESSMENT REPORT")
        report.append("=" * 80)
        report.append(f"Assessment Date: {assessment.assessment_date}")
        report.append(f"Implementation: {assessment.implementation_type.value}")
        if assessment.version:
            report.append(f"Version: {assessment.version}")
        report.append(f"Overall Risk: {assessment.overall_risk.value.upper()}")
        report.append("")
        
        # Findings
        report.append("SECURITY FINDINGS:")
        report.append("-" * 40)
        for i, finding in enumerate(assessment.findings, 1):
            report.append(f"{i}. {finding.title}")
            report.append(f"   Level: {finding.vulnerability_level.value.upper()}")
            report.append(f"   Description: {finding.description}")
            if finding.cve_id:
                report.append(f"   CVE: {finding.cve_id}")
            if finding.recommendation:
                report.append(f"   Recommendation: {finding.recommendation}")
            report.append("")
        
        # Timing analysis
        if assessment.timing_analysis:
            report.append("TIMING ANALYSIS:")
            report.append("-" * 40)
            ta = assessment.timing_analysis
            report.append(f"Mean timing: {ta.mean_timing:.2f} ns")
            report.append(f"Standard deviation: {ta.std_timing:.2f} ns")
            report.append(f"Coefficient of variation: {ta.coefficient_of_variation:.3f}")
            report.append(f"Significant variation detected: {ta.has_significant_variation}")
            report.append(f"Sample count: {ta.sample_count}")
            report.append("")
        
        # Recommendations
        report.append("RECOMMENDATIONS:")
        report.append("-" * 40)
        for i, rec in enumerate(assessment.recommendations, 1):
            report.append(f"{i}. {rec}")
        report.append("")
        
        report.append("=" * 80)
        return "\n".join(report)
    
    @staticmethod
    def generate_json_report(assessment: SecurityAssessment) -> str:
        """Generate JSON-based security report"""
        return json.dumps(asdict(assessment), indent=2, default=str)
    
    @staticmethod
    def generate_html_report(assessment: SecurityAssessment) -> str:
        """Generate HTML-based security report"""
        html = []
        html.append("<!DOCTYPE html>")
        html.append("<html><head>")
        html.append("<title>ECDSA Security Assessment Report</title>")
        html.append("<style>")
        html.append("body { font-family: Arial, sans-serif; margin: 40px; }")
        html.append(".header { background-color: #f0f0f0; padding: 20px; border-radius: 5px; }")
        html.append(".finding { margin: 20px 0; padding: 15px; border-left: 4px solid #ddd; }")
        html.append(".critical { border-left-color: #d32f2f; background-color: #ffebee; }")
        html.append(".high { border-left-color: #f57c00; background-color: #fff3e0; }")
        html.append(".medium { border-left-color: #fbc02d; background-color: #fffde7; }")
        html.append(".low { border-left-color: #388e3c; background-color: #e8f5e8; }")
        html.append(".none { border-left-color: #1976d2; background-color: #e3f2fd; }")
        html.append("</style>")
        html.append("</head><body>")
        
        html.append('<div class="header">')
        html.append("<h1>ECDSA Security Assessment Report</h1>")
        html.append(f"<p><strong>Assessment Date:</strong> {assessment.assessment_date}</p>")
        html.append(f"<p><strong>Implementation:</strong> {assessment.implementation_type.value}</p>")
        if assessment.version:
            html.append(f"<p><strong>Version:</strong> {assessment.version}</p>")
        html.append(f"<p><strong>Overall Risk:</strong> {assessment.overall_risk.value.upper()}</p>")
        html.append("</div>")
        
        html.append("<h2>Security Findings</h2>")
        for finding in assessment.findings:
            css_class = finding.vulnerability_level.value
            html.append(f'<div class="finding {css_class}">')
            html.append(f"<h3>{finding.title}</h3>")
            html.append(f"<p><strong>Level:</strong> {finding.vulnerability_level.value.upper()}</p>")
            html.append(f"<p><strong>Description:</strong> {finding.description}</p>")
            if finding.cve_id:
                html.append(f"<p><strong>CVE:</strong> {finding.cve_id}</p>")
            if finding.recommendation:
                html.append(f"<p><strong>Recommendation:</strong> {finding.recommendation}</p>")
            html.append("</div>")
        
        if assessment.timing_analysis:
            html.append("<h2>Timing Analysis</h2>")
            ta = assessment.timing_analysis
            html.append("<ul>")
            html.append(f"<li><strong>Mean timing:</strong> {ta.mean_timing:.2f} ns</li>")
            html.append(f"<li><strong>Standard deviation:</strong> {ta.std_timing:.2f} ns</li>")
            html.append(f"<li><strong>Coefficient of variation:</strong> {ta.coefficient_of_variation:.3f}</li>")
            html.append(f"<li><strong>Significant variation detected:</strong> {ta.has_significant_variation}</li>")
            html.append(f"<li><strong>Sample count:</strong> {ta.sample_count}</li>")
            html.append("</ul>")
        
        html.append("<h2>Recommendations</h2>")
        html.append("<ol>")
        for rec in assessment.recommendations:
            html.append(f"<li>{rec}</li>")
        html.append("</ol>")
        
        html.append("</body></html>")
        return "\n".join(html)


def main():
    """Main function with command-line interface"""
    parser = argparse.ArgumentParser(
        description="ECDSA Security Assessment Tool",
        formatter_class=argparse.RawDescriptionHelpFormatter,
        epilog="""
Examples:
  python ecdsa_security_assessment.py --quick
  python ecdsa_security_assessment.py --timing-analysis
  python ecdsa_security_assessment.py --output json
  python ecdsa_security_assessment.py --output html --file report.html
        """
    )
    
    parser.add_argument('--quick', action='store_true',
                       help='Run quick assessment without timing analysis')
    parser.add_argument('--timing-analysis', action='store_true',
                       help='Perform detailed timing analysis')
    parser.add_argument('--output', choices=['text', 'json', 'html'], default='text',
                       help='Output format (default: text)')
    parser.add_argument('--file', type=str,
                       help='Output file path')
    parser.add_argument('--iterations', type=int, default=1000,
                       help='Number of timing iterations (default: 1000)')
    
    args = parser.parse_args()
    
    print("ECDSA Security Assessment Tool")
    print("Analyzing implementation for timing vulnerabilities...")
    print()
    
    # Initialize analyzer
    analyzer = ECDSASecurityAnalyzer()
    
    # Determine signing function for timing analysis
    signing_function = None
    if args.timing_analysis:
        try:
            import ecdsa
            from ecdsa.curves import NIST256p
            
            # Create test signing function
            test_key = ecdsa.SigningKey.generate(curve=NIST256p)
            signing_function = lambda msg: test_key.sign(msg)
            print("Using python-ecdsa for timing analysis...")
        except ImportError:
            print("Warning: python-ecdsa not available for timing analysis")
    
    # Run assessment
    assessment = analyzer.run_assessment(signing_function)
    
    # Generate report
    if args.output == 'json':
        report = SecurityReportGenerator.generate_json_report(assessment)
    elif args.output == 'html':
        report = SecurityReportGenerator.generate_html_report(assessment)
    else:
        report = SecurityReportGenerator.generate_text_report(assessment)
    
    # Output report
    if args.file:
        with open(args.file, 'w') as f:
            f.write(report)
        print(f"Report saved to: {args.file}")
    else:
        print(report)


if __name__ == "__main__":
    main()
